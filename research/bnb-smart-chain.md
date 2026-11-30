# BNB Smart Chain

## Rated Path

Ordinary BSC accounts hold funds, and validators accept a transaction from such an account only with a secp256k1 ECDSA signature. This is the default path for user funds, so it is the rated path. EIP-7702 delegation from Pascal and ERC-4337 smart accounts can run other verification code, but the original ECDSA key still controls a delegated account. Contract wallets are a separate workaround and are not rated.

## Approach

BSC has one native transaction signature scheme. The BEP-713 draft roadmap puts post-quantum account signatures in its second phase. That phase needs a hard fork and adds an opt-in, address-preserving transaction path: an account binds a post-quantum key with its existing ECDSA key. An earlier phase would add an algorithm registry and versioned signature formats, so later schemes can be added without a new format break. A closed proof-of-concept client change tested an ML-DSA-44 transaction type with a key registry. Separate drafts propose ML-DSA-44, SLH-DSA, and Falcon verifiers for contracts. Each new scheme still needs a hard fork and a governance process.

## Why This Level

The design meets Level 3: mainnet has one fixed native scheme, a new algorithm needs a hard fork, and a draft migration roadmap exists. The strongest case for Level 2 is that the roadmap plans a registry and opt-in post-quantum accounts alongside ECDSA, but none of this is specified in a Standards BEP or active on any public network. The strongest case for None is that BEP-713 is still an unmerged draft. Contract wallets can verify any scheme in Solidity, but an ML-DSA-44 check costs about 1.2 million gas, about 58 times a basic 21,000-gas transfer, which is not practical cost, so this is not Level 1.

## Evidence

> Migration is opt-in and address-preserving: an account binds a post-quantum key using its existing ECDSA key, and can later require it.

Source: [BEP-713 Draft at Commit 34ea75d](https://github.com/bnb-chain/BEPs/blob/34ea75d01c25230f5e777fd4b24d03ba23675d23/BEPs/BEP-713.md), accessed 2026-11-30.

> Phases 2 and 3 affect consensus and follow the standard BNB Chain governance process, including a governance vote where required.

Source: [BEP-713 Draft at Commit 34ea75d](https://github.com/bnb-chain/BEPs/blob/34ea75d01c25230f5e777fd4b24d03ba23675d23/BEPs/BEP-713.md), accessed 2026-11-30.

> Transaction signatures and consensus votes are migrated to ML-DSA-44 (NIST FIPS 204) and pqSTARK aggregation.

Source: [BSC Post-Quantum Cryptography Migration Report](https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report), accessed 2026-11-30.

> Smart contracts can adopt post-quantum signatures, but verifying them in EVM bytecode is expensive.

Source: [BEP-736 Draft at Commit 22dab0f](https://github.com/bnb-chain/BEPs/blob/22dab0ff0999e3831e61054428a133ec52dacae2/BEPs/BEP-736.md), accessed 2026-11-30.

## Sources

- [Haber Upgrade](https://docs.bnbchain.org/announce/haber-bsc/): Records BEP-381, the P-256 contract verifier at address 0x100.
- [Pascal Upgrade](https://docs.bnbchain.org/announce/pascal-bsc/): Records BEP-441, which brings EIP-7702 code delegation to BSC.
- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702): Specifies that the original secp256k1 key signs the delegation, so ECDSA keeps control.
- [BSC Post-Quantum Cryptography Migration Report](https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report): Reports the ML-DSA-44 transaction prototype, size growth, and throughput tests.
- [BSC Pull Request 3660](https://github.com/bnb-chain/bsc/pull/3660): Records the proof-of-concept transaction type 0x05, the 0x70 key registry, and the closure of the pull request without merge.
- [BEP-707 Pull Request](https://github.com/bnb-chain/BEPs/pull/707): Sets out the family-level three-phase roadmap, with account signatures in Phase 2.
- [BEP-713 Pull Request](https://github.com/bnb-chain/BEPs/pull/713/files): Sets out the BSC roadmap, the hard-fork requirement for account signatures, and the status of each companion BEP.
- [BEP-726 Pull Request](https://github.com/bnb-chain/BEPs/pull/726): Drafts the Phase 0 algorithm registry and versioned envelopes. A third party wrote it, and no editor has reviewed it.
- [BEP-736 Pull Request](https://github.com/bnb-chain/BEPs/pull/736): Proposes ML-DSA-44 and SLH-DSA-SHA2-128s contract verifiers with fixed gas costs.
- [BEP-575 Pull Request](https://github.com/bnb-chain/BEPs/pull/575): Proposes a Falcon contract verifier and optional Falcon validator keys.
- [Jenner Upgrade](https://docs.bnbchain.org/announce/jenner-bsc/): Lists the scope of the Jenner hard fork, which includes no post-quantum BEP.
- [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337): Specifies smart-account validation, which lets an account use a different signature scheme.
- [Candide Supported Networks](https://docs.candide.dev/wallet/api/supported-networks/): Lists BNB Smart Chain as a supported smart-account network.
- [Fireblocks ML-DSA Verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier): Measures 1,226,311 gas for one ML-DSA-44 check in Solidity, not counting the base transaction cost or calldata.

## Watch List

- [BEP Pull Requests About Quantum](https://github.com/bnb-chain/BEPs/pulls?q=is%3Apr+quantum): Check for new Phase 2 Standards BEPs (verification, key binding, transaction type) and for merges of BEP-707, BEP-713, BEP-726, BEP-736, or BEP-575.
- [BEP-713 Pull Request](https://github.com/bnb-chain/BEPs/pull/713): Check the BEP index table for Phase 2 rows that change from "Not started" to a BEP number.
- [BSC Releases](https://github.com/bnb-chain/bsc/releases): Check the release feed for post-quantum transaction types, verifier precompiles, or a PQ fork flag.
- [BSC Upgrade Announcements](https://docs.bnbchain.org/announce/): Check each new hard fork page for post-quantum BEPs and activation times.
- [BNB Chain Blog](https://www.bnbchain.org/en/blog): Check for new post-quantum reports, testnet launches, or roadmap updates.

## Open Questions

- Does the closed proof of concept still count as active development if BEP-713 does not identify a successor account-signature specification?
- The migration report says that transaction signatures were "migrated" and that no wallet changes are needed. The pull request shows a separate opt-in transaction type with a key registry. It is not clear if ECDSA stayed available in the prototype.
- BEP-713 says an account "can later require" its post-quantum key. It does not say if the scheme set will be open to new algorithms through the planned registry without a further hard fork.
- BEP-736 and BEP-575 would cut the cost of contract-wallet checks. It is not known if either verifier is planned for a named hard fork.
