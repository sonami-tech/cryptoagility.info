# cryptoagility.info

A single page that explains crypto agility and rates how well major blockchain ecosystems can adopt new signature schemes.

## Development

```sh
bun install
bun run dev
bun run build
bun run lint
```

Dev server settings are in `vite.config.ts`. Scripts are in `package.json`.

## Data

- Ratings, sources, and notes for each ecosystem: `src/data/ecosystems.json`.
- Level and progress definitions: `src/data/status.ts`.
- Field types: `src/data/types.ts`.
- Research notes, rating precedents, and sources to monitor: `research/`.

## Request an Update

If a rating is wrong or out of date, [open a GitHub issue](https://github.com/sonami-tech/cryptoagility.info/issues). Include the ecosystem, the change, and a link to a primary source.
