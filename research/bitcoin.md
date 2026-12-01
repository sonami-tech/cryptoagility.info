# Bitcoin

## Rated Path

Base-layer outputs hold BTC. Legacy and version-zero SegWit payments normally use ECDSA. Taproot uses Schnorr in its key path and in standard Tapscript checks. Both schemes use secp256k1. The input's spend condition authorizes the BTC used for both the payment and the fee.

## Approach

Taproot introduced a new output commitment and spend rule along with Schnorr. BIP 360 proposes a script-only output that commits to a script tree and removes the key path. A separate proposal must define the new signature check. SHRINCS is one proposal for that check. BIP 361 describes a migration that also needs a separate signature proposal.

## Why This Level

Level 3 fits. The first rule to redesign is the output commitment and spend rule that decides whether a key alone can unlock the BTC. The strongest Level 2 case is the live Tapscript hook for a new key type. BIP 341 still lets a valid Schnorr signature spend the output against its public output key. That bypass would remain if secp256k1 broke, even with an internal key whose secret is unknown. BIP 360 removes the bypass by defining a new output model. Existing P2WSH outputs lack the Tapscript upgrade hooks. The documented signature drafts do not show a plug-in for P2WSH.

## Evidence

> The single witness stack element is interpreted as the signature and must be valid (see the next section) for the public key

Source: [BIP 341](https://bips.dev/341/), accessed 2026-11-30.

> P2MR outputs commit to the Merkle root of a script tree without committing to an internal key.

Source: [BIP 360](https://bips.dev/360/), accessed 2026-11-30.

> the full value of the included UTXOs must be spent or given to a miner as a transaction fee.

Source: [Bitcoin Developer Guide: Transaction Fees and Change](https://developer.bitcoin.org/devguide/transactions.html#transaction-fees-and-change), accessed 2026-11-30.


> Included in this release are the mainnet and testnet activation parameters for the taproot soft fork (BIP341) which also adds support for schnorr signatures (BIP340) and tapscript (BIP342).

Source: [Bitcoin Core 0.21.1 Release Notes](https://bitcoincore.org/en/releases/0.21.1/#taproot-soft-fork), accessed 2026-11-30.

> Tapscript can be upgraded through soft forks by defining unknown key types, for example to add new `hash_types` or signature algorithms.

Source: [BIP 342](https://bips.dev/342/#design), accessed 2026-11-30.

> P2MR outputs operate with nearly the same functionality as P2TR (Pay-to-Taproot) outputs, but with the key path spend removed.

Source: [BIP 360](https://bips.dev/360/), accessed 2026-11-30.

> P2WSH, for instance, does not support tapscript

Source: [BIP 360](https://bips.dev/360/), accessed 2026-11-30.

> When verifying taproot script spends having leaf version 0xc0

Source: [BIP 348](https://bips.dev/348/), accessed 2026-11-30.

## Sources

- [BIP 341](https://bips.dev/341/): Defines the Taproot output commitment and Schnorr key spend.
- [Bitcoin Developer Guide: Transaction Fees and Change](https://developer.bitcoin.org/devguide/transactions.html#transaction-fees-and-change): Explains that the input value covers the transaction fee.

- [Bitcoin Core 0.21.1 Release Notes](https://bitcoincore.org/en/releases/0.21.1/): Defines the Taproot activation mechanism and lists the Schnorr and Tapscript specifications.
- [BIP 342](https://bips.dev/342/): Defines Tapscript signature checks and the soft-fork hooks for new checks.
- [Bitcoin Optech Taproot Activation Report](https://bitcoinops.org/en/newsletters/2021/11/17/): Records mainnet activation of Taproot.
- [BIP 360](https://bips.dev/360/): Proposes a script-only output and explains why P2WSH lacks Tapscript upgrade hooks.
- [BIP 348](https://bips.dev/348/): Limits the proposed signature-from-stack opcode to Tapscript.
- [SHRINCS CHECKSIG Multiplexer Draft](https://github.com/SHRINCS/shrincs-bip/pull/76): Proposes a Tapscript leaf version for new signature checks.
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
