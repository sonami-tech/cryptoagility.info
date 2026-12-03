# Filecoin

## Rated Path

The rated path is a native key account spending FIL and paying its own gas. The `f1` path uses secp256k1 ECDSA, and the `f3` path uses BLS. Delegated `f410` Ethereum accounts still use secp256k1 and follow separate validation rules.

## Approach

Lotus checks BLS messages as a block aggregate and accepts individually signed messages for secp256k1 or Ethereum accounts. The native account constructor accepts only `f1` and `f3`. The maintainer’s account abstraction proposal would let an actor validate top-level messages and set gas terms through a new VM entry point. FIP-0113 added P-256 for contracts only. Filecoin Public Goods Funding requested a quantum migration study and prototype.

## Why This Level

Level 3 applies. The first rule that needs a new design is which accounts can authorize a top-level, fee-paying message. The verifier registry does not grant a new account a sender path: the BLS path requires an aggregate, and the standalone path allows only secp256k1 or Ethereum authorization. The maintainer's account abstraction discussion from 2022 would replace native message and gas validation with a new VM entry point. It never became a FIP, so it shows a path for Level 3 but is not a current plan. The two live key types and the verifier registry are the best case for Level 2, but neither shows a plug-in for a third scheme. The last addition to the sender list, FIP-0055, required a new Ethereum account model and transaction format, even though it reused secp256k1.

Progress is No Public Plan. The funding request asks for a roadmap and a prototype as deliverables, which shows that no current plan exists. A request for a study is not a roadmap or proposal.

## Evidence

> Filecoin supports two types of public key addresses:

Source: [Filecoin Address Guide](https://docs.filecoin.io/core-concepts/filecoin-virtual-machine/addresses), accessed 2026-11-30.

> Filecoin currently uses two types of signatures:

Source: [Filecoin Signature Specification](https://spec.filecoin.io/algorithms/crypto/signatures/), accessed 2026-11-30.

> FIP-0113 enables Filecoin smart contracts to verify signatures from the passkey systems people already rely on like Face ID, fingerprint readers, and hardware security keys.

Source: [Fire Horse Rollout](https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here), accessed 2026-11-30.

> A staged migration path, including what can change without a network upgrade.

Source: [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6), accessed 2026-11-30.

> `address must use BLS or SECP protocol`

Source: [Built-In Account Constructor](https://github.com/filecoin-project/builtin-actors/blob/b7c26f196e8f9e0e607e74adb55d8d89dfe8034b/actors/account/src/lib.rs#L43-L55), accessed 2026-11-30.

> `return typ == crypto.SigTypeSecp256k1 || typ == crypto.SigTypeDelegated`

Source: [Lotus Network Signature Rules](https://github.com/filecoin-project/lotus/blob/v1.36.0/chain/consensus/signatures.go#L61-L70), accessed 2026-11-30.

> A new actor entry point is added to the VM (separate from `invoke`):

Source: [Maintainer Account Abstraction Proposal](https://github.com/filecoin-project/FIPs/discussions/388#discussion-4158066), accessed 2026-11-30.

> This FIP introduces a new signature type and a new transaction format to the protocol.

Source: [FIP-0055: Ethereum Accounts](https://github.com/filecoin-project/FIPs/blob/master/FIPS/fip-0055.md), accessed 2026-11-30.

## Sources

- [Filecoin Address Guide](https://docs.filecoin.io/core-concepts/filecoin-virtual-machine/addresses): The guide distinguishes native key accounts from delegated Ethereum-compatible accounts.
- [Filecoin Signature Specification](https://spec.filecoin.io/algorithms/crypto/signatures/): The specification defines native secp256k1 and BLS signatures.
- [FIP-0113](https://github.com/filecoin-project/FIPs/blob/master/FIPS/fip-0113.md): The proposal specifies P-256 verification for contracts and how the check is metered.
- [Lotus v1.36.0](https://github.com/filecoin-project/lotus/releases/tag/v1.36.0): The release describes the Fire Horse activation and P-256 verifier.
- [Fire Horse Rollout](https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here): Filecoin describes mainnet activation and the scope of passkey verification.
- [Filecoin Public Goods Funding Announcement](https://www.filpgf.io/blog/filecoin-r-and-d-funding-is-open-eight-requests-for-proposals/): The announcement identifies quantum readiness as a research funding topic.
- [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6): The request defines the migration study and devnet proof of concept.
- [Built-In Account Constructor](https://github.com/filecoin-project/builtin-actors/blob/b7c26f196e8f9e0e607e74adb55d8d89dfe8034b/actors/account/src/lib.rs#L43-L55): Limits native account creation to BLS and secp256k1 key addresses.
- [Lotus Network Signature Rules](https://github.com/filecoin-project/lotus/blob/v1.36.0/chain/consensus/signatures.go): Shows the standalone message type checks before dispatch to the registered verifier.
- [Lotus Block Message Checks](https://github.com/filecoin-project/lotus/blob/v1.36.0/chain/consensus/common.go#L181-L313): Shows the distinct block paths for aggregate BLS signatures and individual signatures.
- [Filecoin Message Specification](https://spec.filecoin.io/systems/filecoin_vm/message/): Explains that the account identified as the sender pays gas.
- [Maintainer Account Abstraction Proposal](https://github.com/filecoin-project/FIPs/discussions/388#discussion-4158066): Proposes a new actor entry point for message authorization and fee validation.
- [FIP-0055: Ethereum Accounts](https://github.com/filecoin-project/FIPs/blob/master/FIPS/fip-0055.md): Adds an Ethereum account actor and transaction format while keeping secp256k1.

## Watch List

- [Filecoin Quantum Readiness Request](https://www.filpgf.io/rnd/#rfp-6): Check for a funded study, public deliverables, or a devnet prototype.
- [Filecoin Improvement Proposal Pull Requests](https://github.com/filecoin-project/FIPs/pulls): Look for a new native signature type, address format, or migration procedure.
- [Lotus Releases](https://github.com/filecoin-project/lotus/releases): Check for network versions that enable a new signature type for native messages.
- [Filecoin Built-In Actors Releases](https://github.com/filecoin-project/builtin-actors/releases): Track whether verifier changes apply to contracts, native accounts, or both.

## Open Questions

- Will the quantum readiness work prototype a native account signature or focus on a different Filecoin component?
