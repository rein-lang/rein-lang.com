## 8. Checker rules

When a file has a syntax error, only that error is reported for the file. It is the first syntax error. The other checks run after the syntax error is fixed.

### Errors

| Rule |
| --- |
| A quoted string in a text position (`` text uses backticks: write `...` instead of "..." ``). Text positions are listed in section 2, String kinds |
| A template in a tag position (`` a tag uses quotes: write "green" instead of `green` ``). It is a syntax error. A template with `${}` or a newline shows `...` |
| A function file name has a `/` part that is not an identifier, or is a keyword or reserved word (`invalid function file name`) |
| The file has no function doc comment (`missing doc comment on `NAME`; put /** description */ right before `export default function``). A `//` line comment does not count. |
| The function description is empty (`empty description on `NAME`; write the function description in the doc comment`). A doc block with only `@` tags is empty. |
| A parameter has no doc comment or an empty one |
| A doc comment has `@param` |
| The function body is empty (`function must return something`) |
| A function has more lines than the limit (`` function `NAME` has N lines; the limit is M. Move part of it into its own function and call it with `@./name` ``). It points at the header, `export default function NAME` |
| `rein.json` sets `maxFunctionLines` to a value that is not a positive integer (`` `maxFunctionLines` in rein.json must be a positive integer, such as 40; found VALUE ``). It points at `rein.json`, and the limit stays 40 |
| A program has more than 20 branches of logic (`` the program has N branches of logic; the limit is 20. Each `if` and each `case` body counts as one, over all files of the program. It has more than one responsibility. Move part of it into its own program and call it ``). It points at the header of the entry, and `rein check` prints the code `[branch-limit]` after it. Only `rein check` and the editor show it: a program over the limit still runs |
| A line has more characters than the limit (`` line has N characters; the limit is M. Break the line; a long text can be a template (backticks) that spans lines ``). It points at the part of the line after character M |
| `rein.json` sets `maxLineLength` to a value that is not a positive integer (`` `maxLineLength` in rein.json must be a positive integer, such as 80; found VALUE ``). It points at `rein.json`, and the limit stays 80 |
| Two parameters share a name |
| A function has two or more parameters (`` a function takes one parameter; put `a` and `b` in a struct ``) |
| A struct parameter names a field that its struct does not have, leaves a field out, or names a field twice |
| A struct parameter names an inline struct that the file does not declare, or a shared struct that does not resolve |
| An inline struct is exported |
| A field has no doc comment (`` field `x` needs a doc comment: /** question */ x: ... ``), two fields share a name, or a field union is not valid |
| A `.struct.rein` file holds a function, a second struct, or a struct that is not `export default` |
| A shared struct has no doc comment, or an empty one |
| A `.struct.rein` file name has a `/` part that is not an identifier (`invalid struct file name`) |
| A union has fewer than 2 members |
| A union has a duplicate or an empty member |
| A condition uses a union parameter bare |
| A condition compares a boolean parameter with `===` or `!==` |
| A condition or switch subject names an unknown parameter |
| A condition or switch subject names a `string` parameter, or a format or schema type parameter (`` `pr` is a string input; a condition cannot read it ``, or `` `pr` is an input of type `Iri`; a condition cannot read it `` for a format type, with the name of its type) |
| A bare name in an argument for a `string` parameter is not a `string` parameter of the caller (`` `x` is not a string input ``) |
| An argument for a `boolean` or union parameter is not a bare name or a literal (`` `ci` of `@./merge` is `"green" \| "red"`; pass a parameter or an answer of that type, ... ``), or names a value of another type (`` `ci` is `"green" \| "red"`, but `big` of `@./review` is `boolean` ``) |
| A union argument can be a member that the target's union lacks (`` `ci` can be `pending`, which `ci` of `@./merge` does not have; its members are `green`, `red` ``) |
| A quoted union argument is not a member (`` `blue` is not a member of `ci` of `@./merge`; members are `green`, `red` ``) |
| A parameter or answer is named `true` or `false` (`` `true` is a boolean literal; pick another name ``) |
| `switch` subject is not a union |
| A compared value or case value is not a member of the union |
| A switch does not have a case for every member |
| Two case labels use the same value |
| A `case` body does not end in a return (`case falls through; end it with return`) |
| An `if` block does not end in a return (`every `if` block must end in a return`) |
| A path through the function ends without a return (`every path must return something`) |
| A statement follows a terminating statement (`unreachable statement`) |
| A reference does not resolve (`` cannot find function `@./x` ``), or leaves the root (`` `@../../x` leaves the project root ``) |
| A program reference names a program that is not installed (`` cannot find program `x`; run `rein list` to list programs ``), or a function the program does not have (`` cannot find function `f` in program `x` ``) |
| A program reference targets a function that is not the entry of the program (`` `@pr-handling/ci/fix` reaches inside program `pr-handling`; call its entry `@pr-handling` instead. If `ci/fix` must run alone, move it to its own program: https://rein-lang.com/docs/call-programs-by-entry ``). Section 4, References, has the rule |
| A reference to a template is returned without a call |
| A call, a hand-off or an `await` has a positional argument (`` missing argument `a` in call to `@./tpl`; write `a=value` ``) |
| A call, a hand-off or an `await` names an argument that is not a parameter (`` `c` is not a parameter of `@./tpl`; parameters are a, b ``) |
| A call, a hand-off or an `await` gives one parameter twice (`` `a` is given twice in call to `@./tpl`; give each name once ``) |
| A call, a hand-off or an `await` leaves a `string` parameter out (`` missing argument `b` in call to `@./tpl`; write `b=value` ``) |
| A call, a hand-off or an `await` gives arguments to a function with no parameters (`` `@./x` takes no arguments; return it without a call ``) |
| A call to a function that is not a template is not the value of a `return`, for example inside an argument or a `request` value (`A hand-off cannot be an argument of a call.`) |
| A std name is unknown, or a call names a std item that is not a template |
| A template has an `if`, a `switch`, an import, or a statement other than one template return |
| A template parameter is not used |
| A template interpolates a boolean, or a name that is not a parameter or an answer |
| An `import type`, `import *`, or side-effect import (`` `import *` is not supported; write `import { name } from "path";` ``). A named import is allowed, section 4, Imports |
| `await` without `export default async function` |
| `await` of a name other than `request` or an import (``only `request` or an imported program can be awaited``) |
| `await` outside a `const` answer (`` `await` gives an answer; import the program, then write `/** question */ const name: Type = await program(...);`, then read `name` ``) |
| An `await` names a template (`` `@./tpl` is a template; only a function can be awaited ``). A target that does not resolve, or a wrong argument, gives the hand-off errors above |
| An answer has no doc comment |
| An answer is a `string` (``a `string` answer is not allowed; answer a struct with a `string` field``) |
| A struct answer names a struct that does not exist (`` cannot find struct `X` ``) |
| A field of a struct answer is not in the struct (`` `z` is not a field of `Pick`; fields are pr, task ``), or the answer itself is read as a value (`` `pick` is a struct answer; read one of its fields, like `pick.field` ``) |
| An answer name clashes with a parameter or another answer (`` duplicate name `x` ``) |
| An answer or a boolean const is used before its declaration (`` `x` is used before it is declared ``) |
| A top-level `const` gives the parser error ``expected `export default function`, found reserved word `const` `` (it reuses the existing parser error) |
| A boolean const value that reads a `string` input gives `` `name` is a string input; a condition cannot read it `` (it reuses the existing condition error, since the const value is a condition) |
| A boolean const value that reads a union bare, with no comparison, gives `` union parameter `kind` needs a comparison, like `kind === "..."` `` (the same error as in an `if`) |
| A boolean const name clashes with a parameter (`` `x` shadows a parameter; pick another name ``) or with an answer or another const (`` duplicate name `x` ``). An answer that clashes with a parameter gives `duplicate name`, not the shadow text |
| The process root has no `main.rein` (`project has no main.rein; it is the agent's entry point`). It is reported on `main.rein`, at 1:1. A step reports it only when its entry is missing too |
| A `@timeout` is not above a function (a non-function target) |
| A `?? value` that does not fit the answer's type: `` the fallback does not fit `name`: ... `` (section 4, Calls with return) |
| A function has two `@timeout` annotations |
| A `@timeout` or `request` `timeout` duration is not valid: a bare number other than `0`, a negative value, an unknown unit, or text that does not parse. The message lists the accepted units (section 4, Timeouts) |
| A hand-off reaches, inside another program, a program that is not installed or a function that the program does not have (`` `@b/main` hands off to `@c/main`: unknown program `c`; run `rein list` to list programs, or `rein install -g c` to install it ``). It is reported on the function of this project that starts the hand-off, at 1:1 |
| A hand-off reaches a file of another program, a struct file that a reached function uses included, that has a syntax error, a reference to a missing local file, a used import that does not check, or a struct type that does not resolve (`` program `b` has an error in `@b/main`: cannot find function `@./gone`; fix it in that program, or install a version of `b` that has the fix ``). It is reported on the function of this project that starts the hand-off, at 1:1 |
| `main` has no `@timeout` (`` `main` has no `@timeout`; add `@timeout("10m")` above it, or `@timeout(0)` for no limit. `rein migrate timeouts` adds `@timeout(0)` ``) (section 4, Timeouts) |

### Warnings

| Rule |
| --- |
| A parameter is declared but never used |
| A boolean const is never used (`unused const `x``) |
| A condition, or a boolean const value, has more than 2 operands (`this condition has N operands; the limit is 2. Name a part of it with a const, ...`) |
| A hand-off or an `await` leaves a `boolean` or union parameter of the target out (`` missing argument `ci` in call to `@./merge`; write `ci=value` ``). The target asks the agent for it (section 4, Inputs) |
| An inline struct is not the parameter of the function in its file (`unused struct`) |
| An `await` stores the answer of a function in a union, and the function can give a member that no `switch` or `if` on the answer names (`` `pick` can be `failed`, which `@./ask` answers; no `switch` or `if` on `pick` names it ``). The members are the union answers that the called function, or a function it hands off to, tests with a `switch`. A member that ends as another word of the caller's union counts as that word. A member with any other end counts as itself. It is given only when the two unions share a member |
| An `async` function has no `await` |
| A reference cycle, such as `a -> b -> a`. A cycle acts as a loop. The checker gives one warning on every return or `await` of a reference that closes the cycle. The one exception: a cycle with an `await` call on it is not warned when a question comes before one of its edges (a parameter the agent answers, or a `request` answer above the call). Each level then asks a new key, and the 64-step limit still stops endless recursion. An `await` with no question before it on the cycle, such as `const again: boolean = await @./a;` as the first step, is warned, since it fails at the 64-step limit |
| A doc tag other than `@param` (`unknown tag `@x``) |
| A function cannot be reached from the entry (`main`, or `entry` in `rein.json`) through references (`x is not reachable from main`). This warning is not given when the entry is missing or has a syntax error |
| A function that exactly one other function calls is not in the folder named after that caller (`` `fix_ci` is only called by `merge`; move it to `merge/fix_ci.rein` so the folders show the process. The move changes its answer keys ``). A function that only the entry calls belongs at the root. It is not given when the entry is missing or has a syntax error, since reachability is unknown. Section 1 has the rule and its exceptions |
| An `if` has no empty line above it, unless it is the first statement of its block (`add an empty line before `if``). It points at the `if` keyword. Section 2 has the rule |
| An `if` block has no empty line after its closing `}`, unless the next non-empty line is a `}` (`add an empty line after the `if` block`). It points at the `}`. Section 2 has the rule |
| A parameter, struct field or answer name holds an uppercase letter (`` `isDraft` is camelCase; names are snake_case: write `is_draft` ``) |
