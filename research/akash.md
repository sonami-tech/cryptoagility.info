# Akash

## Rated Path

Rate native AKT sends on Akash mainnet. AKT on Solana is a hosted token.

## Approach

Akash verifies transfers with the registered account key and charges the first signer by default. Additional key types reuse those rules.

## Why This Level

The SDK upgrade supports other classical signers. Akash has not committed to the newer post-quantum key. Native spending remains live pending a separate cutover.

## Evidence

> Carry out standard AKT transfers and key management operations.

Source: [Primary evidence](https://akash.network/docs/developers/akt/queries-and-transactions/), accessed 2026-12-02.

## Sources

- [Akash documents native AKT transfers and account keys.](https://akash.network/docs/developers/akt/queries-and-transactions/)
- [The Akash application pins its Cosmos SDK dependency.](https://github.com/akash-network/node/blob/v2.3.0/go.mod)
- [Akash describes its Solana migration and the separate future cutover.](https://akash.network/blog/november-2026-at-akash/)
- [Akash documents the mainnet upgrade to Cosmos SDK 0.53.](https://akash.network/blog/akash-mainnet-14-the-core-overhaul-that-changes-everything/)
- [The Akash SDK verifies transactions across account key types.](https://github.com/akash-network/cosmos-sdk/blob/v0.53.8-akash.1/x/auth/ante/sigverify.go#L575-L591)
- [Cosmos documents the upstream post-quantum account key.](https://docs.cosmos.network/sdk/latest/keys/post-quantum-keys)

## Watch List

- [Akash Node Releases](https://github.com/akash-network/node/releases): Check native account-key changes and whether the Akash chain remains open for spending.
