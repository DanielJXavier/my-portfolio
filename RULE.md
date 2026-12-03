# Commit message rules

Write commit subjects using this format:

```text
type[optional scope][!]: description
```

The scope and breaking-change marker are optional. Separate the prefix from the
description with a colon and a space. As this repository's style, keep the
description concise and imperative, use lowercase for the type and scope, and
do not end the description with a period. These style choices go beyond the
Conventional Commits specification.

A commit may also have a body, separated from the description by a blank line,
and footer lines after another blank line.

Use a type that describes the change:

- `feat`: add user-facing functionality
- `fix`: correct a defect
- `refactor`: restructure code without changing behavior
- `style`: make formatting or visual changes
- `test`: add or update tests and snapshots
- `chore`: update tooling, dependencies, or maintenance tasks
- `docs`: change documentation
- `content`: update portfolio copy or content data

Examples:

```text
feat(home): add project quality section
fix(security): restrict unsafe-eval to development
refactor(timeline): extract shared timeline item layout
test(visual): update responsive screenshots
chore(deps): update some packages
content(experience): add an accomplishment
```

Use the most specific accurate type and scope. Mark breaking changes with `!`
immediately before the colon, or include a `BREAKING CHANGE: description`
footer. A body by itself does not mark a commit as breaking.

```text
feat(api)!: change response shape

BREAKING CHANGE: clients must use the new response fields
```
