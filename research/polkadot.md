# Polkadot

## Rated Path

The rated path is a user account that controls native DOT on Polkadot Hub. User account keys authorize spending. Validator session keys serve a separate role.

## Approach

User accounts support Sr25519, Ed25519, and secp256k1 ECDSA. The Ethereum-style variant uses the same ECDSA scheme with a different address derivation. A governance-approved runtime upgrade can add a signature type. A new host verifier can also require a node binary upgrade. Fellowship RFC 165 proposes opt-in SLH-DSA accounts and a separate hybrid upgrade path for existing accounts.

## Why This Level

This meets Level 2. The runtime accepts multiple schemes, and users need a network upgrade before they can select another native scheme. The strongest case for Level 1 is a Revive contract that holds DOT and checks its own signatures. Standalone virtual machine benchmarks and runtime weights do not show the cost of a complete custom-signature DOT spend.

## Evidence

> Account keys are keys that are meant to control funds.

Source: [Polkadot User Cryptography](https://developers.polkadot.com/wiki/learn/learn-cryptography/), accessed 2026-11-30.

> An ECDSA/SECP256k1 signature but with a different address derivation.

Source: [Polkadot SDK MultiSignature Reference](https://paritytech.github.io/polkadot-sdk/master/sp_runtime/enum.MultiSignature.html), accessed 2026-11-30.

> The runtime is stored on the blockchain itself.

Source: [Polkadot Runtime Upgrades](https://developers.polkadot.com/wiki/learn/learn-runtime-upgrades/), accessed 2026-11-30.

> AssetHub and Polkadot Vault add support for SLH-DSA-SHAKE-128s signatures too.

Source: [Revised Fellowship Account Draft](https://raw.githubusercontent.com/burdges/Polkadot-RFCs/pq_accounts/text/0000-pq_accounts.md), accessed 2026-11-30.

## Sources
- [Polkadot User Cryptography](https://developers.polkadot.com/wiki/learn/learn-cryptography/): Separates user account keys from session keys.
- [Polkadot SDK MultiSignature Reference](https://paritytech.github.io/polkadot-sdk/master/sp_runtime/enum.MultiSignature.html): Lists the runtime signature variants.
- [Polkadot Hub Runtime Source](https://raw.githubusercontent.com/polkadot-fellows/runtimes/main/system-parachains/asset-hubs/asset-hub-polkadot/src/lib.rs): Shows the Hub account and transaction types and the Revive configuration.
- [Polkadot SDK Ethereum-Style Account Change](https://github.com/paritytech/polkadot-sdk/pull/8757): Explains the Ethereum-style account variant.
- [Polkadot Runtime Upgrades](https://developers.polkadot.com/wiki/learn/learn-runtime-upgrades/): Explains how the network upgrades its runtime.
- [Release of Smart Contracts on Polkadot](https://forum.polkadot.network/t/release-of-smart-contracts-on-polkadot/16848): Documents the Revive contract path on the Hub.
- [PolkaVM and the Revive Runtime Target](https://paritytech.github.io/revive/developer_guide/target.html): Explains the contract compilation target.
- [Parity PolkaVM Benchmarks](https://github.com/paritytech/polkavm/blob/master/BENCHMARKS.md): Measures standalone virtual machine workloads.
- [Polkadot Hub Revive Weights](https://raw.githubusercontent.com/polkadot-fellows/runtimes/main/system-parachains/asset-hubs/asset-hub-polkadot/src/weights/pallet_revive.rs): Defines weights for runtime contract operations.
- [Fellowship RFC 165: Post-Quantum Accounts](https://github.com/polkadot-fellows/RFCs/pull/165): Tracks the account migration proposal.
- [Revised Fellowship Account Draft](https://raw.githubusercontent.com/burdges/Polkadot-RFCs/pq_accounts/text/0000-pq_accounts.md): Proposes opt-in hash-based accounts and a hybrid migration path.

## Watch List
- [Fellowship RFC 165](https://github.com/polkadot-fellows/RFCs/pull/165): Check revisions for scheme choices, account migration, and links to implementations.
- [Fellowship Runtime Releases](https://github.com/polkadot-fellows/runtimes/releases): Check Hub release notes for account rules and activation details.
- [Polkadot SDK Releases](https://github.com/paritytech/polkadot-sdk/releases): Check for verifier host calls, signature types, and signer tooling.
- [Revive Releases](https://github.com/paritytech/revive/releases): Check for contract backends and full native DOT spend benchmarks.

## Open Questions
- What weight and fees does a full native DOT spend with a custom contract verifier incur on the Hub?
- Which account derivation and migration rules will the runtime and wallets share?
