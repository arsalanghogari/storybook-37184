# storybook#37184

Vitest unit tests that import a story fail with `Cannot find package 'react'` under pnpm's global virtual store.

```sh
pnpm install
node_modules/.bin/vitest run
```

Start Vitest through the bin, not `pnpm exec`: pnpm 12 adds a resolve hook there that hides the error. The pnpm store has to be outside this folder, which is the default.

| Test | Imports | Result |
| --- | --- | --- |
| `tests/plain-story.test.tsx` | a story with no addon imports | passes |
| `tests/story-with-docs-page.test.tsx` | a story that imports `@storybook/addon-docs/blocks` for its docs page | fails |
| `tests/preview.test.tsx` | `.storybook/preview.tsx`, which imports `@storybook/addon-themes` | fails |
