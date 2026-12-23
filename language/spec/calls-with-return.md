### Calls with return

A function can run another function and use its result as a value. The answer is a `const`, as for `request`. The value after `await` is an imported function or program (section 4, [Imports](imports.md)):

```ts
import { open_prs } from "./work/open_prs";
import { main } from "priority-projects";

interface Projects {
  /**
   * The high priority repositories (`owner/name`), comma-separated,
   * or `-`.
   */
  repos: string;
  /** Did priority-projects find no repository? */
  none: boolean;
}

@timeout("10m")
/** Work on the high priority projects of a workplace. */
export default async function work(
  /** The workplace folder that lists the projects. */
  workplace: string,
) {
  /** The high priority repositories. */
  const projects: Projects = await main(workplace=workplace);

  if (projects.none) {
    return `No priority project has activity.`;
  }

  return open_prs(repos=projects.repos);
}
```

- The forms are `await name(args)` and `await name` with no arguments. The target is any hand-off target: an imported function (`import { fix } from "./ci/fix";`), or a program (`import { main } from "pr-handling";`). The deprecated `@program` and `@program/function` forms work the same until rein 0.2.0. The argument rules are the rules of a hand-off (section 4, Inputs). Every parameter of the target is given by name, once. A target with no parameters takes no arguments.
- The doc comment and type rules are the rules of a `request` answer (section 4, Async requests): a doc comment, and a `boolean`, union or struct type. `await` needs `export default async function`.
- The target must be a function. A template gives text, not a run: `` `@./tpl` is a template; only a function can be awaited ``. A target that does not resolve gives the errors of a hand-off. A program target follows the `package.json` rule and targets only the entry of the program (section 4, References).
- `await name` outside a `const` answer is an error: `` `await` gives an answer; import the program, then write `/** question */ const name: Type = await program(...);`, then read `name` ``.
- `rein step` walks the target as a hand-off. Its questions and requests have the target's keys after the caller's answer key and `>`, such as `work.projects>@priority-projects/main.has_list` (section 11). Each call has its own keys, so two calls of one function, or each level of a recursive call, ask their questions again. A hand-off inside it is followed. When the target ends with text, the run does not end: the next step is a request for the `const` (section 11). When the `const` has an answer, the function goes on after the `await`.
- A target may itself use `await`. The innermost `await` is answered first.

#### Fallback answers

`?? value` after an `await` gives the answer when the wait fails or passes a budget. The walk then goes on after the `await`:

```ts
/** Did the review finish? */
const reviewed: boolean = await review(pr=pr) ?? false;
```

- The value is a literal of the answer's kind: `true` or `false` for a `boolean`, a tag in quotes such as `"skipped"` for a tag answer, text in backticks such as `` `none` `` for a text answer, or a struct with every field, such as `` { repos: `-`, none: true } ``. A field of a struct takes `true`, `false`, a tag, or text in backticks. Text has no `${}`. A callback answer takes no fallback. A value of another kind is a parse error, such as `` this answer takes `true` or `false` after `??` ``. A value outside the type is a check error: `` the fallback does not fit `name`: ... ``.
- A call fails when its walk stops with an error, such as a missing argument, a bad format or the 64-step limit.
- A call passes a budget when a `@timeout` inside it passes: the target's own budget, or the budget of a function or a request it reaches.
- A `request` with a `timeout` takes `??` too: ``await request(`Wait for CI`, { timeout: "10m" }) ?? "late"``.
- The run budget and the caller's own `@timeout` are not caught. A deadline is fixed, so nothing extends it.
- The innermost `await` with a fallback answers first. An `await` with no `??` keeps the old rule: the run ends with the error or the timeout.
- `rein step`, `rein run` and saved runs put the fallback in `answers` under the `const`'s key, such as `work.projects`. A later step reads it as any other answer.
