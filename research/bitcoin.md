# Bitcoin

## Rated Path

Base-layer transaction outputs hold BTC. Standard legacy and version-zero SegWit payments use ECDSA. Taproot uses Schnorr for its key path and native Tapscript signature checks. Both use secp256k1. The rated path is the rule that lets a user spend the output.

## Approach

A soft fork can add an output type or define a new signature check in Tapscript. Users can opt in by sending funds to an output with the new rule. BIP 360 proposes a Taproot-style output with no key path, but does not add a signature scheme. BIP 361 describes a migration that requires a separate signature proposal. SHRINCS is one proposed hash-based check.

## Why This Level

Level 2 applies because Bitcoin enforces two distinct signature algorithms and adds native checks by upgrade. ECDSA and Schnorr share a curve but have different verification rules. The strongest case for Level 1 is that Script can enforce a user-defined spending condition. A one-time hash-based Script spend required costly off-chain computation and direct miner submission. It did not establish practical support for arbitrary verifiers.

## Evidence

> Included in this release are the mainnet and testnet activation parameters for the taproot soft fork (BIP341) which also adds support for schnorr signatures (BIP340) and tapscript (BIP342).

Source: [Bitcoin Core 0.21.1 Release Notes](https://bitcoincore.org/en/releases/0.21.1/#taproot-soft-fork), accessed 2026-11-30.

> Tapscript can be upgraded through soft forks by defining unknown key types, for example to add new `hash_types` or signature algorithms.

Source: [BIP 342](https://bips.dev/342/#design), accessed 2026-11-30.

> P2MR outputs operate with nearly the same functionality as P2TR (Pay-to-Taproot) outputs, but with the key path spend removed.

Source: [BIP 360](https://bips.dev/360/), accessed 2026-11-30.

## Sources

- [Bitcoin Core 0.21.1 Release Notes](https://bitcoincore.org/en/releases/0.21.1/): Defines the Taproot activation mechanism and lists the Schnorr and Tapscript specifications.
- [BIP 342](https://bips.dev/342/): Defines Tapscript signature checks and the soft-fork hooks for new checks.
- [Bitcoin Optech Taproot Activation Report](https://bitcoinops.org/en/newsletters/2021/11/17/): Records mainnet activation of Taproot.
- [BIP 360](https://bips.dev/360/): Proposes a script-only output without a new signature algorithm.
- [BIP 361](https://bips.dev/361/): Proposes limits on legacy signatures and requires a separate post-quantum signature proposal.
- [Blockstream Research SHRINCS Proposal](https://blog.blockstream.com/op_checkshrincs-a-hash-based-signature-opcode-for-post-quantum-bitcoin/): Describes a hash-based signature opcode.
- [SHRINCS Working Repository](https://github.com/SHRINCS/shrincs-bip): Contains the draft, reference code, and test vectors.
- [Handling Post-Quantum Signatures on the Stack](https://delvingbitcoin.org/t/handling-pq-signatures-on-the-stack/3128): Discusses a Tapscript prototype for large signatures.
- [StarkWare Mainnet Script Spend](https://starkware.co/blog/the-first-quantum-safe-bitcoin-transaction-has-been-mined/): Describes the experimental spend and its direct miner submission.
- [Mainnet Transaction Record](https://mempool.space/api/tx/305a24ffea912b9cf428f29ebf952321c96dab5bab284fc0d0801562f5abab07): Records confirmation and transaction weight for the experiment.
- [StarkWare Computation Report](https://starkware.co/blog/ai-research-competition-cut-quantum-safe-bitcoin-costs-by-79-in-a-week/): Documents the off-chain computation required by the Script method.

## Watch List

- [Bitcoin Improvement Proposals](https://github.com/bitcoin/bips): Look for numbered signature proposals and changes to BIPs 360 and 361.
- [Bitcoin Core Releases](https://github.com/bitcoin/bitcoin/releases): Check for signature validation code and activation parameters.
- [SHRINCS Working Repository](https://github.com/SHRINCS/shrincs-bip): Follow the opcode draft, test vectors, and performance results.
- [Delving Bitcoin Protocol Design Feed](https://delvingbitcoin.org/c/protocol-design/7.rss): Look for prototype reviews and solutions for large signatures in Tapscript.

## Open Questions

- Which signature scheme and activation rules will a consensus proposal specify?
- What are the measured size, signing cost, and relay requirements for a repeatable Script-based spend?
