# Crypto Agility Tracker

A single page that explains crypto agility and rates how ready major blockchain ecosystems are to adopt new signature schemes.

## Development

```sh
bun install
bun run dev      # serves on all interfaces at port 5173
bun run build
bun run lint
```

## Data

Ecosystem ratings live in `src/data/ecosystems.json`. Each entry lists its sources and research date. The level and progress definitions live in `src/data/status.ts`.
