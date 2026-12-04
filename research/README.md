# Research

One Markdown file per ecosystem. The file name is the ecosystem's `name` in `src/data/ecosystems.json`, lowercased, with each run of other characters replaced by one hyphen. For example, `ASI Alliance (Fetch.ai)` becomes `asi-alliance-fetch-ai.md`.

Keep only stable facts: the approach the chain takes and the evidence for it. Current ratings, progress, and recent events live in `src/data/ecosystems.json`. `scripts/check-data.mjs` fails the build when a file is missing or has no matching ecosystem.

## Shared Files

- `precedents.md`: rulings on edge cases. Apply them to every ecosystem.
- `upstream.md`: shared sources that many chains inherit, such as EIPs and the Cosmos SDK. Check them once per update.
- `excluded.md`: past coverage decisions and assets to recheck. The ranking and cutoff are in `src/data/ecosystems.ts`.

## File Format

```markdown
# Ecosystem Name

## Rated Path
The account or transaction path that secures user funds, and why this path is the one rated.

## Approach
How the chain adds new signature schemes, in a few plain sentences.

## Why This Level
Which level rule in `src/data/status.ts` the design meets, and the strongest case for a different level.

## Evidence
> Exact short quote from official documentation.

Source: [Title](https://example.com/permalink), accessed YYYY-MM-DD.

## Sources
- [Title](https://example.com): What this source supports.

## Watch List
- [Title](https://example.com): What to look for, and how to check it (feed, release page, or proposal repo).

## Open Questions
- Points to settle at the next update.
```

## Rules

- After each research pass, set `evaluatedOn` in `src/data/ecosystems.json` to the review date (`YYYY-MM-DD`) for every ecosystem you reviewed, even if its rating stayed the same.
- Quote exact text. Keep quotes short.
- Prefer stable links: pinned commits, versioned docs, and numbered proposals.
- The Watch List names the places to check on each update, so they do not need to be found again.
