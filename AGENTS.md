<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules

1. Keep code clean and maintainable.
2. Use TypeScript strict mode and avoid any.
3. Keep company content in src/content and configuration in src/config.
4. Keep UI separate from content data.
5. Build reusable components when they serve a real need.
6. Keep components focused and avoid premature abstraction.
7. Consume centralized design tokens; do not scatter raw brand colors through components.
8. Use AOS for scroll reveal animations.
9. Do not install unnecessary dependencies.
10. Preserve original company assets and do not overwrite them.
11. Never invent company information.
12. Maintain responsive behavior and accessible interaction states.
13. Do not break existing functionality.
14. Run npm run lint, npm run typecheck, and npm run build before reporting implementation work complete.
15. Report incomplete work and verification limits honestly.
