# WorkBot

WorkBot is an enterprise workflow app built with the Next.js App Router, TypeScript, Tailwind and shadcn/ui.

- Use Node 24 and the pinned pnpm version. Run `pnpm install --frozen-lockfile`, then `pnpm dev`.
- Run `pnpm format` to format and `pnpm check` before pushing. Use `pnpm start` after a successful build.
- Put routes under `src/app`, shared UI in `src/components`, generated primitives in `src/components/ui`, and reusable logic in `src/lib`.
- Prefer Server Components. Mark only interactive boundaries with `"use client"`. Keep Cache Components enabled.
- Read `process.env` only in `src/lib/config.ts`. Never expose secrets to the browser.
- Keep changes small. Review the diff, CI and phone and desktop previews before merging with a merge commit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
