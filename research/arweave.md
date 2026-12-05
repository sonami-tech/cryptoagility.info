# Arweave

## Rated Path

Rate native AR transfers and their fees. AO is a compute layer that stores its process messages on Arweave.

## Approach

The 2.9 upgrade added ECDSA to format 2 transfers. A user can move AR to a new address and pay fees with its ECDSA key.

## Why This Level

Both schemes use the same balances, format 2 transfer fields, and fee debit. ECDSA changes the key and signature encoding, including public-key recovery.

## Evidence

> ECDSA transactions can be used for transferring tokens and uploading data, just like RSA txs.

Source: [Primary evidence](https://docs.arweave.org/developers/development/overview/ecdsa-keys), accessed 2026-12-02.

## Sources

- [Arweave documents RSA and ECDSA transaction signing.](https://docs.arweave.org/developers/development/overview/ecdsa-keys)
- [The 2.9.1 release records the hard fork that added ECDSA.](https://github.com/ArweaveTeam/arweave/releases/tag/N.2.9.1)
- [Arweave's node API defines the native transaction and its fee field.](https://docs.arweave.org/developers/arweave-node-server/http-api)
- [Arweave's node code verifies both schemes and defines the format 2 signing data.](https://github.com/ArweaveTeam/arweave/blob/N.2.9.1/apps/arweave/src/ar_tx.erl)
- [Arweave records a confirmed ECDSA transfer.](https://arweave.net/tx/i7YMaURIk0NVDUZcjaWRYIKRcNoPeC6adXreSx7x59I/status)
- [First ECDSA Transfer](https://arweave.net/tx/G1Z4TdCsibbAdTBQRs-LEazAf5A16gv-aHpHgMgorlA): A format 2 transfer with an empty owner field moved 0.1 AR to another address and paid its own fee in block 1,602,527 on February 3, 2025. It is the earliest transfer in the ECDSA settled set that ships with node release N.2.9.8.

## Watch List

- [Arweave Node Releases](https://github.com/ArweaveTeam/arweave/releases): Check for new transaction signature schemes.

## Open Questions

- Is G1Z4TdCs… the earliest ECDSA transfer? It is the earliest in the settled set shipped with N.2.9.8. Mature cannot be tested before 2028 Q1.
