# AGENTS.md

## Project

Static React, TypeScript, Vite, and Tailwind site. Commands are in `package.json`. Dev server settings are in `vite.config.ts`.

## Folders

- `research/`: one file per ecosystem with its approach, quoted evidence, sources, and a watch list of sources to monitor. Shared files hold rating precedents, upstream sources, and excluded tokens. The format is in `research/README.md`.
- `playbooks/`: procedures we follow regularly, such as daily research and updates. Follow the matching playbook when you do that work.

## Rules

- Run every build, lint, and test command at low priority: `ionice -c3 nice -n19 <command>`.
- Treat build and lint warnings as errors.
- Keep the page neutral. Do not favor or spotlight any ecosystem.
- The only Sōnami mention is the "Made by" credit in the footer.
- Every major section needs a graphic or table, not only text.
- Keep copy short. Use no em dashes as sentence connectors.
- Every piece of visible text is either a complete sentence with ending punctuation or a Title Case label with no ending period. This covers headings, labels, values, legends, and text inside graphics.

## Ratings

- Definitions live in `src/data/status.ts`. Data lives in `src/data/ecosystems.json`.
- Level rates what the design allows. Use the Level 1 definition in `src/data/status.ts` and the evidence rules in `research/precedents.md`.
- Progress rates how far the ecosystem has come toward a new signing scheme on the rated path, through its roadmap or a scheme it has already added.
- Back every rating with primary sources in the entry's `sources`. `scripts/check-data.mjs` enforces the minimum on build.
- Re-rate every ecosystem under the current rules when a rule changes.
- Apply the rulings in `research/precedents.md`. Record each new ruling there.
- Use the CoinMarketCap snapshot and cutoff in `src/data/ecosystems.ts`. Rate distinct live chains with public user spending and retain selected chains outside the cutoff. Leave out tokens that have no live chain of their own.
- Keep each description field short and plain.
- Update requests come in through GitHub issues.
