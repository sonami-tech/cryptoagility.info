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

- Ratings, sources, notes, and market caps: `src/data/ecosystems.json`. The map and table use the same ecosystem records. The map calculates the score from Level and Progress.
- Level and progress definitions: `src/data/status.ts`.
- Store one positive circulating market cap in USD per CoinMarketCap asset in `marketCaps`. Use the historical snapshot for `snapshotDate`, or the asset’s same-day historical quote if it is outside the snapshot listing. Set `marketCapAsset` to the asset key or `null` if no verified quote is available. For `null`, add a `marketCapNote` with the reason and source URL.
- Field types: `src/data/types.ts`.
- Research notes, rating precedents, and sources to monitor: `research/`.

## Request an Update

If a rating is wrong or out of date, [open a GitHub issue](https://github.com/sonami-tech/cryptoagility.info/issues). Include the ecosystem, the change, and a link to a primary source.
