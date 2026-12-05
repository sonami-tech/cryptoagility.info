# Algorand

## Rated Path
The rated path is a native ALGO payment signed through `pqsig`. A user can fund an off-curve Falcon account directly or set it as the authorized address of an existing account. Only the Falcon key can authorize a payment while that rekey is in effect. The account pays the fee as part of the payment.

## Approach
The v42 upgrade added native Falcon-1024 and the `pqsig` envelope. The envelope carries a scheme identifier, a salt, a public key, and a signature. The protocol sets an enable flag and a fee contribution per scheme. Users can opt in with a new key or the existing rekey rule.

## Why This Level
Level 2 reuses the live `pqsig` signature envelope, the authorized-address check, and the base fee plus a per-scheme charge. The account guide documents the registry and reserves an identifier for Falcon-512. Another registry entry does not need a new transaction format. The v42 release and consensus table show that the normal upgrade process can switch a scheme on.

The strongest case for Level 1 is a user-written LogicSig. Falcon verification uses a built-in instruction added by upgrade. Whether user-written verifiers for representative schemes fit the LogicSig budget remains open.

## Evidence
> the protocol maintains a registry of schemes, each individually gated by consensus parameters with its own fee contribution.

Source: [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/), accessed 2026-11-30.

> Your public address stays the same; from that point on, only the Falcon key can authorize its transactions.

Source: [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/), accessed 2026-11-30.

> This consensus upgrade release brings post-quantum (Falcon-1024) account signatures

Source: [go-algorand v5.0.0-stable release](https://github.com/algorand/go-algorand/releases/tag/v5.0.0-stable), accessed 2026-11-30.

> Crypto: add Falcon-512 support alongside Falcon-1024

Source: [go-algorand v5.1.1-stable release, Not Yet Enabled section](https://github.com/algorand/go-algorand/releases/tag/v5.1.1-stable), accessed 2026-11-30.

> `v42.EnablePQSchemeFalcon1024 = true`

Source: [go-algorand v5.0.0 Consensus Parameters](https://raw.githubusercontent.com/algorand/go-algorand/v5.0.0-stable/config/consensus.go#L1531-L1555), accessed 2026-11-30.

## Sources
- [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/): Describes the `pqsig` envelope, the scheme registry, Falcon-1024 as the only enabled scheme, Falcon-512 as reserved, rekeying as the migration path, the 3,000 µAlgo minimum fee, and the lack of post-quantum native multisig.
- [Algorand Post-Quantum Cryptography Roadmap](https://algorand.co/blog/algorand-post-quantum-cryptography-roadmap): Lists native Falcon accounts, multi-scheme support, hybrid accounts, post-quantum multisig, Falcon-512, hardware wallet work, and consensus research. A footnote states that native accounts went live on mainnet with v5.0.0.
- [Technical Brief: Quantum-Resistant Transactions on Algorand with Falcon Signatures](https://algorand.co/blog/technical-brief-quantum-resistant-transactions-on-algorand-with-falcon-signatures): Explains how a LogicSig that calls `falcon_verify` over the transaction ID authorized the first mainnet Falcon spend.
- [Mainnet indexer: transaction 7LLFUXNQ…CDXQ](https://mainnet-idx.algonode.cloud/v2/transactions/7LLFUXNQUPYVWLJK3AVFPUM3BBTF3IQ2URIHHXYM7KOZNSL2CDXQ): Records a LogicSig-signed self-payment in round 54015837 with a fee of 4,000 µAlgo.
- [AVM Opcodes](https://dev.algorand.co/reference/algorand-teal/opcodes/): Lists `falcon_verify` with a cost of 1,700 for FalconDet1024 and 850 for FalconDet512.
- [Smart Contract Costs and Constraints](https://dev.algorand.co/concepts/smart-contracts/costs-constraints/): Sets the LogicSig opcode budget at 20,000.
- [go-algorand v5.0.0-stable release](https://github.com/algorand/go-algorand/releases/tag/v5.0.0-stable): The consensus upgrade release that added native Falcon-1024 accounts, delegated post-quantum LogicSigs, and `algokey pq` commands.
- [go-algorand v5.1.1-stable release](https://github.com/algorand/go-algorand/releases/tag/v5.1.1-stable): Lists Falcon-512, `mldsa_verify`, a LogicSig post-quantum scheme, and hashed Ed25519 accounts as not yet enabled, and contains no protocol upgrade.
- [go-algorand consensus versions](https://github.com/algorand/go-algorand/blob/master/protocol/consensus.go): Defines v42 as the version that enables Falcon-1024 signatures.
- [go-algorand v5.0.0 Consensus Parameters](https://raw.githubusercontent.com/algorand/go-algorand/v5.0.0-stable/config/consensus.go#L1531-L1555): Shows the Falcon-1024 switch and the standard upgrade from v41 to v42.
- [Mainnet Falcon-1024 Payment](https://mainnet-idx.algonode.cloud/v2/transactions/ALLHBOUWZ466DUIKM4WOKKUKVL5X3YZFGH4D5EHOIZXAZIAPGFQA): Records a native Falcon-1024 signature and a 3,000 microALGO sender fee.
- [First Falcon Account Transfer](https://allo.info/tx/FGIBAT7WRFHU6TVZXCJLZKSACXD2XC4RRNJP3F47DHJP4NCJSIJA): On August 22, 2026, in round 64,321,479, account `JTK5E7FZ…` sent 0.11 ALGO and paid a 3,000-microALGO fee. Only a `pqsig` signed it, and the account has no rekey. The address derives from the Falcon key, so no Ed25519 key can spend from it.
- [Falcon LogicSig Transfer](https://mainnet-idx.algonode.cloud/v2/transactions/7LLFUXNQUPYVWLJK3AVFPUM3BBTF3IQ2URIHHXYM7KOZNSL2CDXQ): The sender address is the hash of the LogicSig program, so the program alone is the spend rule. It calls the built-in `falcon_verify` instruction, which consensus v41 enabled about 2.5 hours earlier. The account was never rekeyed, and it paid every fee in its group. Under the built-in verifier ruling, this September 25, 2025, payment is the earliest qualifying transfer.

## Watch List
- [go-algorand releases](https://github.com/algorand/go-algorand/releases): Look for a consensus upgrade that moves Falcon-512, `mldsa_verify`, or new `pqsig` schemes out of the Not Yet Enabled section. Check the release feed at `https://github.com/algorand/go-algorand/releases.atom`.
- [go-algorand consensus versions](https://github.com/algorand/go-algorand/blob/master/protocol/consensus.go): Look for a new consensus version and the signature parameters it turns on. Compare with the mainnet `/v2/status` field `last-version`.
- [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/): Look for new enabled scheme identifiers in the `pqsig` section and changes to the Limitations list, such as post-quantum multisig.
- [AVM Opcodes](https://dev.algorand.co/reference/algorand-teal/opcodes/): Look for new verification opcodes such as `mldsa_verify` and cost changes to `falcon_verify`.
- [ARCs pull requests](https://github.com/algorandfoundation/ARCs/pulls): Look for wallet standards for post-quantum keys. Open drafts include Falcon derivation from the ARC-76 seed and post-quantum support in ARC-60.
- [Algorand Foundation blog](https://algorand.co/blog): Look for roadmap updates on Falcon-512, post-quantum multisig, hardware wallets, and post-quantum consensus.

## Open Questions
- Which consensus upgrade will enable Falcon-512 and native post-quantum multisig?
- The `mldsa_verify` opcode is in the node code but not enabled. Confirm whether ML-DSA will also become an account scheme or stay a contract opcode.
- Hardware wallets do not yet sign with Falcon, and the hierarchical deterministic derivation standard for Falcon keys is still under discussion.
- Multisig accounts remain Ed25519 only, and rekeying a multisig to Falcon leaves a single-key account. Track when hybrid and multi-scheme multisig ship.
- Consensus messages and the VRF still use classical cryptography. This is outside the rated path but is part of the published roadmap.
- The live Falcon-1024 path lets any user secure funds today, but Falcon-512, hybrid accounts, and post-quantum multisig from the same roadmap are not live. Decide whether these items count toward the roadmap that progress measures.
