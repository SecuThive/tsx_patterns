# TSX Patterns

A production-grade React/Next.js pattern reference for teams that need copy-ready UI blocks.

## Folder Structure

- `app`: Next.js App Router entrypoints and route groups
- `components/ui`: composable UI primitives that prioritize copy/paste ergonomics
- `components/patterns`: Preview/Code modules for every pattern variant
- `content`: remote MDX documents that power long-form docs
- `lib`: shared utilities, hooks, and the pattern metadata registry

## Tech Stack

- Next.js App Router on top of strict TypeScript
- Tailwind CSS + Framer Motion for styling and motion
- Remote MDX (content layer)
- Accessibility-first UI inspired by shadcn

## Development

```bash
pnpm install # or npm install / yarn
pnpm run dev
```

Add new metadata entries to `patternRegistry` and place the Preview/Code files under `components/patterns/<name>` whenever you introduce a pattern.
