### Imports

An import names a function, a shared struct or a schema type of another file. Rein has one import form: the named import, as in TypeScript. The name in the braces is the name that the target declares.

```ts
import { fix } from "./ci/fix";
import { Message } from "./message.struct";
import { Ticket } from "./ticket.schema";
import { main } from "pr-handling";
import { Findings } from "review-handler/findings.schema";
```

- `import { fix } from "./ci/fix";` names the function that `ci/fix.rein` declares with `export default function`.
- `import { Message } from "./message.struct";` names the struct that `message.struct.rein` declares with `export default interface`.
- `import { Ticket } from "./ticket.schema";` names the string type that `ticket.schema.json` declares as its `title`. See [Format and schema types](format-and-schema-types.md).
- `import { main } from "pr-handling";` names the entry function of the installed program `pr-handling`. The name is the name that the entry declares, here `main`.
- `import { Findings } from "review-handler/findings.schema";` names the schema type of `findings.schema.json` in the root of the installed program `review-handler`. A shared struct of a program is named the same way: `import { Message } from "some-program/message.struct";`.

Rules:

- Imports come first in the file, before the doc comment of the function.
- Each name in the braces is the name that the target declares. Another name is an error: `` `./ci/fix` declares `fix`, not `fixCi`; write `import { fix } from "./ci/fix"` ``.
- `as` gives a local name when two targets declare the same name: `import { fix as ciFix } from "./ci/fix";`. An `as` that keeps the same name is a warning.
- A file exports one name, so the braces hold one name. A second name is an error. Write one `import` line for each name.
- A path that starts with `./` or `../` names a file of the project. It has no `.rein` extension. The target must stay inside the project root, as in References (section 4).
- `"./message.struct"` names `message.struct.rein`. A struct name is used only as a type. A schema name is used only as a type. A function name is used only as a hand-off, a template call or an `await`.
- A bare path, such as `"pr-handling"`, names an installed program. The `package.json` dependency rules of References apply. Any other function of the program is an error. Call the program by its entry instead: https://rein-lang.com/docs/call-programs-by-entry.
- A bare path can also name a type file of an installed program: the program name, `/`, and a path that ends in `.schema` or `.struct`, such as `"review-handler/findings.schema"`. The path is relative to the root of that program. It finds the program as a program import does, and the same `package.json` dependency rule applies. A missing file is an error that names the program: `` program `review-handler`: cannot find schema `./gone.schema`; add a `gone.schema.json` file ``. A type is used only as a type, so the program's functions stay private.
- The function identity stays the root-relative name, such as `ci/fix`. The CLI, the JSON output, the graph and the answer keys do not change.
- An import of a `.struct` file that fails gives the real cause. "cannot find struct" is only for a missing file. A file that exists and gives no struct is named, with its syntax error as detail: `` `message.struct.rein` has no valid `export default interface`: expected `:`, found name `string` ``. A file with no exported struct gets the fix instead of a detail: `` `message.struct.rein` has no `export default interface`; write `export default interface Name { ... }` in it ``.
- An import name cannot be a std name, such as `delegate` or `askUser`. Std names stay global and need no import. Two imports with the same local name are an error.
- An import name cannot equal a parameter, destructured field, const or struct name of the file. rein 0.1.4 gives a warning. rein 0.2.0 makes it an error.
- An import that the file does not use is a warning.
- `import type`, `import * as` and side-effect imports (`import "./x";`) are errors. Each error names the form to use.

Two forms are deprecated. Each one still checks until rein 0.2.0.

- A default import, such as `import fix from "./ci/fix";`, gives a warning. It becomes an error on 2026-12-19.
- An `@` reference, such as `return @./ci/fix;`, gives a warning. It becomes an error on 2026-12-19. Write the named import instead, as in the example above. References (section 4) describe the old form.

`rein check --deny-deprecated` makes each deprecated form an error. `rein migrate imports` changes every file of a project to named imports. `rein migrate imports --check` lists the files it would change and exits 1 if there are any.
