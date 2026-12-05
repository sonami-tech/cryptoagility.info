# Bitcoin

## Rated Path

Base-layer outputs hold BTC. Legacy and version-zero SegWit payments normally use ECDSA. Taproot uses Schnorr in its key path and in standard Tapscript checks. Both schemes use secp256k1. The input's spend condition authorizes the BTC used for both the payment and the fee.

## Approach

Taproot introduced a new output commitment and spend rule along with Schnorr. BIP 360 proposes a script-only output that commits to a script tree and removes the key path. A separate proposal must define the new signature check. SHRINCS is one proposal for that check. BIP 361 describes a migration that also needs a separate signature proposal.

Two mainnet Script workarounds need no soft fork. The published spends show what their specific locks can do. A submission route open to any user and practical support for other representative schemes remain open. StarkWare's one-time hash lock spent in a 1,321 vB transaction and needed direct miner submission. Fireblocks Labs' PQB puts hashes of one-time secrets in a legacy output script. The spender reveals some secrets, solves GPU puzzles, and signs with ECDSA. Binohash uses legacy `FindAndDelete` to bind the revealed secrets to the chosen transaction, so SegWit cannot use it. Both checks must pass, so a broken ECDSA key alone cannot spend, but the hash signature cannot spend alone either. Default nodes do not relay the transactions, so a miner must accept them directly. The published spend used 1,508 vB, about 14 times a simple SegWit spend, plus an estimated $3 of GPU work. Each lock is single-use, and a second spending proof, such as a fee bump, weakens it. No independent end-to-end review was found.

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

> Both the locking transaction and the spending transaction go to a miner directly.

Source: [PQB Whitepaper, Relay Policy](https://github.com/fireblocks-labs/pqb/blob/e99da3d2ed5d7e248bfdadb6f935ca837214572d/whitepaper/whitepaper.tex#L1446-L1451), accessed 2026-12-02.

> This is **unaudited research code**.

Source: [PQB README](https://github.com/fireblocks-labs/pqb/blob/e99da3d2ed5d7e248bfdadb6f935ca837214572d/README.md), accessed 2026-12-02.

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
- [Fireblocks PQB Announcement](https://www.fireblocks.com/blog/post-quantum-bitcoin-pqb-launch): Announces PQB and explains direct miner submission.
- [PQB Whitepaper](https://github.com/fireblocks-labs/pqb/blob/e99da3d2ed5d7e248bfdadb6f935ca837214572d/whitepaper/PQB.pdf): Documents the hybrid design, costs, and security assumptions.
- [PQB Mainnet Spend](https://mempool.space/tx/0b2b0ea10d58adf4e35e6010ad345d53ff0c40b75ef0c9b5d6082223b1611757): Records the size, fee, and block of the published spend.
- [PQB Explorer Mainnet Index](https://pqbexplorer.com/index/mainnet.json): Lists known PQB spends.
- [First Taproot Key-Path Spend](https://mempool.space/tx/33e794d097969002ee05d336686fc03c9e15a597c1b9827669460fac98799036): In block 709,635 on November 14, 2021, one P2TR input with a single 64-byte Schnorr signature paid a 21,250-sat fee.
- [Mature Usage Count](https://mainnet.observer): Daily data from Mainnet Observer counts transactions whose inputs all spend Taproot, minus script-path inputs. Each quarter from 2023 Q4 to 2026 Q3 has 2,255,094 to 19,406,166 such transactions, 3.6% to 38.7% of all transactions. Every day had at least 9,446. These are lower bounds for key-path-only transfers.

## Watch List

- [Bitcoin Improvement Proposals](https://github.com/bitcoin/bips): Look for numbered signature proposals and changes to BIPs 360 and 361.
- [Bitcoin Core Releases](https://github.com/bitcoin/bitcoin/releases): Check for signature validation code and activation parameters.
- [SHRINCS Working Repository](https://github.com/SHRINCS/shrincs-bip): Follow the opcode draft, test vectors, and performance results.
- [Delving Bitcoin Protocol Design Feed](https://delvingbitcoin.org/c/protocol-design/7.rss): Look for prototype reviews and solutions for large signatures in Tapscript.
- [PQB Repository](https://github.com/fireblocks-labs/pqb): Check for audits, relayable designs, and new spends.

## Open Questions

- Which signature scheme and activation rules will a consensus proposal specify?
- What are the measured size, signing cost, and relay requirements for a repeatable Script-based spend?
- Will an independent review confirm the PQB script and its quantum work estimate? Can a successor relay normally and allow safe fee bumps?
