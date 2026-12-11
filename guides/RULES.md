# Rules and Reasons

Most rules come from each tool's **recommended** preset. We add only a few on top.

**The pattern:** errors are real bugs or clear mistakes. Warnings are nudges.

## Formatting (Prettier)

| Setting                      | Value    | Why                                                                      |
| ---------------------------- | -------- | ------------------------------------------------------------------------ |
| Semicolons                   | None     | Less noise. Prettier handles the edge cases.                             |
| Quotes in code               | Single   | Common in JS. Angular's own default. Strings with HTML need no escaping. |
| Quotes in markup (JSX, HTML) | Double   | Matches HTML. Angular templates are double, so both stacks match.        |
| Indent                       | 2 spaces | Standard for JS, TS, HTML.                                               |
| Line width                   | 120      | Fits modern screens without forcing early wraps.                         |
| Trailing commas              | All      | Cleaner diffs when adding items.                                         |
| Arrow parens                 | Always   | One style, easy to add parameters.                                       |
| One attribute per line       | On       | Templates and JSX are easier to read and diff.                           |
| Line endings                 | LF       | One standard on every OS. See `.gitattributes`.                          |
| Angular template whitespace  | Ignored  | Prettier can wrap templates freely.                                      |

Short rule: **single quotes for code, double for markup, backticks for inserting values.**

## Base (every project)

| Rule                            | Level  | Why                                                        |
| ------------------------------- | ------ | ---------------------------------------------------------- |
| `@eslint/js` recommended        | preset | Catches common JS bugs.                                    |
| `typescript-eslint` recommended | preset | Catches common TS bugs.                                    |
| `no-unused-vars`                | warn   | Prefix a name with `_` to mark it as intentionally unused. |
| `no-explicit-any`               | warn   | Nudges toward real types without blocking work.            |

### JS and TS lint the same

Many projects mix legacy JS with newer TS, so the same code gets the same result in either. `typescript-eslint` recommended
turns on a few core rules for TS files. We turn the same rules on for JS files:

| Rule                    | Level | Why                                                          |
| ----------------------- | ----- | ------------------------------------------------------------ |
| `no-var`                | error | Use `let` or `const`. `npm run lint:fix` converts most.      |
| `prefer-const`          | error | Shows which values never change. `npm run lint:fix` does it. |
| `prefer-rest-params`    | error | Use `...args` instead of `arguments`.                        |
| `prefer-spread`         | error | Use `f(...args)` instead of `f.apply(null, args)`.           |
| `no-array-constructor`  | error | Use `[1, 2]` instead of `new Array(1, 2)`.                   |
| `no-unused-expressions` | error | A statement that does nothing is usually a bug.              |

Two rules stay TS only: `no-require-imports` (CommonJS JS uses `require` on purpose) and `no-this-alias`
(`var self = this` is common in legacy JS).

Some core rules are off for TS files because the TypeScript compiler already catches those problems, like `no-undef`.
They stay on for JS files, which have no compiler.

### Imports (JS only)

The `eslint-plugin-import-x` recommended preset catches import mistakes in JS files. In TS files, the compiler already does.

| Rule                         | Level  | Why                                                   |
| ---------------------------- | ------ | ----------------------------------------------------- |
| `import-x` recommended       | preset | Bad import paths, missing exports, duplicate imports. |
| `no-named-as-default`        | off    | Style warning, not a bug.                             |
| `no-named-as-default-member` | off    | Style warning, not a bug.                             |

Config files (`*.config.*`) and `scripts/` run in Node. They get Node globals, like `process`, and no browser globals, so
`window` or `document` there is an error. Other JS and TS files get browser globals.

Test files get the test runner's globals, like `describe`, `it` and `expect`, plus Node globals. This covers Jest, Vitest
and Jasmine/Karma. Test files are `*.spec.*`, `*.test.*`, anything in `__tests__/` or `__mocks__/`, and setup files like
`setupTests.js`. Other files still get an error for `expect`, so a test helper used outside tests gets caught.

## Angular

| Rule                                         | Level  | Why                                                                     |
| -------------------------------------------- | ------ | ----------------------------------------------------------------------- |
| angular-eslint TS + template + accessibility | preset | Angular bugs and a11y.                                                  |
| Selector prefix `app`                        | error  | Avoids clashes with other libraries' elements.                          |
| `===` in templates                           | error  | `==` hides type bugs.                                                   |
| No negated async                             | error  | `!(x \| async)` is true while loading. Usually a bug.                   |
| No duplicate attributes                      | error  | Always a mistake.                                                       |
| Track-by in loops                            | warn   | Performance.                                                            |
| Attribute order                              | warn   | Structural, refs, attributes, inputs, two-way, outputs. Easier to scan. |

## React

These rules cover `.js`, `.jsx` and `.tsx` files. Older React apps keep JSX in `.js` files.

| Rule                    | Level  | Why                                                |
| ----------------------- | ------ | -------------------------------------------------- |
| react + jsx-runtime     | preset | React bugs. No need to import React in every file. |
| react-hooks recommended | preset | Hook rules, including the React Compiler rules.    |
| jsx-a11y recommended    | preset | Accessibility. Matches Angular's a11y rules.       |
| `prop-types`            | off    | TypeScript types props. JS projects choose.        |
| Self-closing components | warn   | `<Foo />` instead of `<Foo></Foo>`.                |
| No useless fragments    | warn   | Removes extra `<></>`.                             |
