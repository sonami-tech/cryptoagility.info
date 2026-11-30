# CKB (Nervos Network)

## Rated Path

A lock script sets the conditions for spending a cell that holds CKB. The network runs this script as part of transaction validation. The chosen lock directly controls the funds; it does not need a separate default-key approval.

## Approach

Anyone can publish a RISC-V verifier and reference it from a lock. Users opt in by sending funds to cells that use that lock. The default uses secp256k1. JoyID passkeys use P-256, and an audited SLH-DSA lock has authorized a mainnet spend. A data hash pins the verifier binary and virtual machine version. The published SLH-DSA deployment instead uses an upgradeable type hash with a multisignature authority.

## Why This Level

Level 1 fits because users can deploy and use a new signature verifier without a vote, fork, or permission. The documented mainnet spend included a roughly 7.9 KB signature witness and paid a normal size-based transaction fee. The benchmark for that lock variant is within the node's default transaction-pool cycle limit. The strongest case for Level 2 is that some parameter sets can exceed ordinary verification limits and the shared deployment has an upgrade authority. Neither prevents users from deploying and pinning an efficient verifier themselves.

## Evidence

> The signature algorithm and hash function used in the Lock Script are not hardcoded by the CKB protocol.

Source: [Nervos: Lock Script](https://docs.nervos.org/docs/tech-explanation/lock-script), accessed 2026-11-30.

> The network does not fork. Old addresses continue to function. The upgrade is permissionless and can occur gradually over time.

Source: [Nervos: Native Quantum Resistance](https://docs.nervos.org/docs/ckb-features/native-quantum-resistance), accessed 2026-11-30.

> This means the Script expects the exact binary content of the code to be present in one of the transaction’s `cell_deps`.

Source: [Nervos: Data Hash vs. Type Hash](https://docs.nervos.org/docs/tech-explanation/data-type-diff#data-hash), accessed 2026-11-30.

## Sources

- [Lock Script](https://docs.nervos.org/docs/tech-explanation/lock-script): Explains how a lock defines cell ownership and verifies a spend.
- [Native Quantum Resistance](https://docs.nervos.org/docs/ckb-features/native-quantum-resistance): Describes permissionless lock deployment and gives verification benchmarks.
- [Data Hash vs. Type Hash](https://docs.nervos.org/docs/tech-explanation/data-type-diff): Explains immutable and upgradeable code references.
- [Lina Mainnet Announcement](https://talk.nervos.org/t/nervos-ckb-lina/3857): Records the launch of the network.
- [JoyID CKB Contract](https://docs.joyid.dev/guide/ckb/smart-contract): Documents P-256 passkey verification in a CKB lock.
- [JoyID Mainnet Launch](https://talk.nervos.org/t/ckb-weekly/7306/20): Records the wallet launch on mainnet.
- [Mainnet Script Replay](https://talk.nervos.org/t/what-recent-mainnet-transactions-cost-in-cycles-script-by-script/11245/2): Measures JoyID and default lock execution in production transactions.
- [Quantum-Resistant Lock Repository](https://github.com/nervosnetwork/quantum-resistant-lock-script): Records the audit, deployment, and cycle benchmarks.
- [Cryptape Deployment Confirmation](https://github.com/cryptape/quantum-resistant-lock-script/pull/16#issuecomment-3741299931): Identifies the mainnet deployment.
- [Mainnet Deployment Record](https://raw.githubusercontent.com/nervosnetwork/quantum-resistant-lock-script/main/deployment/mainnet/README.md): Describes the shared lock's upgrade authority.
- [Quantum Purse](https://github.com/quantumpurse/quantum-purse): Documents a wallet for holding and spending CKB with SLH-DSA.
- [Cells Mainnet Spend](https://talk.nervos.org/t/post-quantum-ownership-on-ckb-without-changing-your-contract-notes-from-cells/10797): Identifies a fee-paying mainnet spend, its size, and the verified lock binary.
- [CKB Node Configuration](https://raw.githubusercontent.com/nervosnetwork/ckb/develop/resource/ckb.toml): Lists the default transaction-pool verification cycle limit.
- [Transaction Size and Cycle Discussion](https://talk.nervos.org/t/what-s-the-max-size-and-max-cycles-of-a-tx/7167/2): Distinguishes block limits from transaction-pool limits.
- [ML-DSA Lock Prototype](https://talk.nervos.org/t/a-second-post-quantum-lock-for-ckb-ml-dsa-beside-sphincs-checked-and-measured/11217): Reports testnet spends and measurements for a second post-quantum signature family.
- [SHRINCS Lock Prototype](https://talk.nervos.org/t/shrincs-324-byte-stateful-post-quantum-signatures/10740): Records a testnet implementation of a stateful signature scheme.

## Watch List

- [CKB Node Releases](https://github.com/nervosnetwork/ckb/releases.atom): Check the release feed for virtual machine changes and transaction limits.
- [CKB RFCs](https://github.com/nervosnetwork/rfcs/pulls): Check pull requests for lock, witness, and signature standards.
- [Quantum-Resistant Lock Repository](https://github.com/nervosnetwork/quantum-resistant-lock-script/commits/main/): Check commits for audits, deployment changes, and measured costs.
- [Nervos Talk](https://talk.nervos.org/latest.rss): Check the feed for independent measurements and mainnet spends with custom locks.
- [Quantum Purse Releases](https://github.com/quantumpurse/quantum-purse/releases.atom): Check the release feed for signer support and recovery tools.

## Open Questions

- Do mainstream wallets support a version of the SLH-DSA lock pinned by data hash?
- What fees and cycle counts do ordinary transfers with multiple lock groups incur under SLH-DSA and newer lock designs?
