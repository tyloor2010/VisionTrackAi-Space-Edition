## Project rules

- Database schema definitions under `supabase/migrations/` and `drizzle/` are maintained separately; do not modify them as part of static-site changes.
- The site is one page: `src/routes/index.tsx` holds the first screen and composes anchored sections from `src/components/site/*`; navigation uses in-page anchors. Why: the owner asked for one smooth-scrolling shell.
- Demo risk maths (TTI, collision probability, status thresholds) lives in `src/lib/collision.ts` as pure functions with tests in `src/test/collision.test.ts`; the canvas only draws. Why: the rules stay testable.
- The contact form is client-only and prepares a `mailto:` message without storing visitor data. Why: the site is hosted as a static GitHub Pages build.
