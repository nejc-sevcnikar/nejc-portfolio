# Component conventions

## Code

- Minimal code. No helper functions, early returns, flags, wrappers, or doc comments in the TSX.

## Props

- An optional prop gets no default unless the default changes behaviour (`as = "span"`, `type = "body"`, `titleType = "h3"`, `valueType = "body"`).
- Render nothing for an empty optional part (`value` is omitted when empty).
- A required prop is typed as required and has no default (`title`).

## Classes

- Every component accepts `className`. Combine classes inline with `classNames` from `classnames`. Never assign that call to a const.
- Nested element overrides go through a `styles` prop: a plain object of `{ xClass }` entries (`titleClass`, `valueClass`). Do not destructure it or give it a default.
- The SCSS module is imported as `classes` (`import classes from "./X.module.scss"`).

## Files

- Each component lives in `src/components/<kebab-name>/` with `X.tsx` and `X.module.scss`.
- Named export and default export.

## Sizing

- No fixed values for dimensions or positioning unless the owner says so.
- Where component SCSS uses `px`, keep the value a multiple of 4 (`gap: 12px` in TitleAndValue). Ask the owner when unsure.

## Responsive

- Desktop-first. Use the mixins from `src/styles/_breakpoints.scss` (`small` 480px, `mobile` 760px, `tablet` 1024px, `laptop` 1280px) via `@use "@/styles/breakpoints" as *;`.
- Never hand-write media queries.

## Typography

- When an element can't use `Text`, apply typography with the mixins from `src/styles/_typography.scss` via `@use "@/styles/typography" as *;`. Never hand-write font-size, weight, line-height, or letter-spacing.

## Tokens

- Prefer existing design tokens in `src/styles.css`.
- All text renders through `Text` with a type preset. Component SCSS adds only colour or small tweaks, never its own font-size, weight, line-height, or letter-spacing.

## Workflow

- One component at a time, on branch `component-developer/feat/<component-name>`. The owner reviews the branch, then a PR is opened and the owner merges it.
