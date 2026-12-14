---
title: "skill-to-rein: convert a skill to a program"
description: "A published Rein program that converts an agent skill to a Rein program. Steps and decisions go to the program, and the knowledge stays in the skill."
---

# skill-to-rein

A published program that converts an agent skill to a Rein program. It lives in its own repo, [rein-lang/skill-to-rein](https://github.com/rein-lang/skill-to-rein).

The agent reads the skill and splits it in two parts. The steps and decisions go to a plan. The knowledge stays in the skill. A subagent writes the program from the plan. `rein check` gates the program. The user approves the graph. If the user wants it, the program trims the skill to its knowledge, with one line that names the new program.

For when a skill needs a program, see [Skills are manuals, programs are apps](/rein-vs-skills).

## Files

| File | Function | Job |
| --- | --- | --- |
| `main.rein` | `main` | Entry point. Resumes from `.skill-to-rein/plan.md` when an earlier run wrote it. |
| `plan_program.rein` | `plan_program` | Reads the skill and writes the plan. Stops when the skill holds only knowledge. |
| `write_program.rein` | `write_program` | A subagent writes the program. `scripts/check.sh` runs `rein check`. |
| `write_program/review.rein` | `write_program/review` | Shows the user `rein graph`. The user approves, asks for changes, or starts over. |
| `write_program/review/save.rein` | `write_program/review/save` | Keeps the program. Trims the skill when the user wants that. |

## What it shows

- **A script as a gate.** `check.sh` prints `clean` only when `rein check` reports 0 errors and 0 warnings. The agent answers with its last line.
- **Not every skill needs a program.** A skill that holds only knowledge stays a skill. The program stops and says so.
- **A subagent hand-off.** `write_program` gives the writing to a subagent with `delegate`.
- **A retry without a cycle.** On "change", the agent saves the feedback to `.skill-to-rein/feedback.md` and starts the program again. `main` finds the plan and goes to `write_program`.

## Run it

```sh
rein install -g "github:rein-lang/skill-to-rein#<commit sha>"
rein step skill-to-rein \
  --input skill=<skill folder> \
  --input folder=<folder for the new program>
```

The scripts need a POSIX shell and the `rein` CLI.

## Graph

```mermaid
flowchart TD
    M["main"] -- "no earlier run" --> P["plan_program"]
    M -- "plan exists" --> W["write_program"]
    P -- "steps and decisions" --> W
    P -- "knowledge only" --> K["keep the skill, stop"]
    P -- "no SKILL.md, or no plan" --> Q["ask the user"]
    W -- "rein check is clean" --> R["write_program/review"]
    W -- "problems after three fixes" --> Q
    R -- "approve" --> S["write_program/review/save"]
    R -- "change" --> F["write feedback, start again"]
    F -.-> M
    S -- "user wants it" --> T["trim the skill to knowledge"]
    S -- "keep the skill" --> E["done"]
```

## Source

The source lives in [rein-lang/skill-to-rein](https://github.com/rein-lang/skill-to-rein). This page does not copy it, so it cannot drift.
