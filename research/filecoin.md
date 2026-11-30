# Filecoin

## Rated Path

The rated path is a native Filecoin key account spending FIL. Users can choose an `f1` account with secp256k1 ECDSA or an `f3` account with BLS. Delegated `f410` accounts use Ethereum-compatible addresses and follow a separate validation path.

## Approach

The protocol defines which signature types native key accounts may use. A network upgrade is required to add another type. Fire Horse added a P-256 verifier for contracts through FIP-0113. It uses Filecoin's Wasm-based gas metering. Filecoin Public Goods Funding requested a study of quantum-sensitive components, a staged migration plan, and a devnet proof of concept.

## Why This Level

Level 2 fits because native key accounts can opt into either of two protocol-defined schemes. Level 1 would require users to add arbitrary schemes to secure the rated funds at practical cost, without a network upgrade. Deployable contracts are the strongest case for higher agility. FIP-0113 helps contracts validate passkeys and leaves the native signature list unchanged. The funding request defines research and prototype deliverables and leaves scheme selection to later work.

## Evidence

> Filecoin supports two types of public key addresses:

Source: [Filecoin Address Guide](https://docs.filecoin.io/core-concepts/filecoin-virtual-machine/addresses), accessed 2026-11-30.

> Filecoin currently uses two types of signatures:

Source: [Filecoin Signature Specification](https://spec.filecoin.io/algorithms/crypto/signatures/), accessed 2026-11-30.

> FIP-0113 enables Filecoin smart contracts to verify signatures from the passkey systems people already rely on like Face ID, fingerprint readers, and hardware security keys.

Source: [Fire Horse Rollout](https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here), accessed 2026-11-30.

> A staged migration path, including what can change without a network upgrade.

Source: [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6), accessed 2026-11-30.

## Sources

- [Filecoin Address Guide](https://docs.filecoin.io/core-concepts/filecoin-virtual-machine/addresses): The guide distinguishes native key accounts from delegated Ethereum-compatible accounts.
- [Filecoin Signature Specification](https://spec.filecoin.io/algorithms/crypto/signatures/): The specification defines native secp256k1 and BLS signatures.
- [FIP-0113](https://github.com/filecoin-project/FIPs/blob/master/FIPS/fip-0113.md): The proposal specifies P-256 verification for contracts and how the check is metered.
- [Lotus v1.36.0](https://github.com/filecoin-project/lotus/releases/tag/v1.36.0): The release describes the Fire Horse activation and P-256 verifier.
- [Fire Horse Rollout](https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here): Filecoin describes mainnet activation and the scope of passkey verification.
- [Filecoin Public Goods Funding Announcement](https://www.filpgf.io/blog/filecoin-r-and-d-funding-is-open-eight-requests-for-proposals/): The announcement identifies quantum readiness as a research funding topic.
- [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6): The request defines the migration study and devnet proof of concept.

## Watch List

- [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6): Check for a funded study, public deliverables, or a devnet prototype.
- [Filecoin Improvement Proposal Pull Requests](https://github.com/filecoin-project/FIPs/pulls): Look for a new native signature type, address format, or migration procedure.
- [Lotus Releases](https://github.com/filecoin-project/lotus/releases): Check for network versions that enable a new signature type for native messages.
- [Filecoin Built-In Actors Releases](https://github.com/filecoin-project/builtin-actors/releases): Track whether verifier changes apply to contracts, native accounts, or both.

## Open Questions

- Will the quantum readiness work prototype a native account signature or focus on a different Filecoin component?
