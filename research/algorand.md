# Algorand

## Rated Path
The rated path is the native account. A transaction is authorized by an Ed25519 `sig`, an Ed25519 `msig`, a LogicSig, or a post-quantum `pqsig`. Existing accounts can rekey to a post-quantum address and keep their own address. This path is rated because it holds user funds and the protocol checks the signature scheme directly.

## Approach
Algorand adds a signature scheme through a consensus upgrade. The `pqsig` field is a generic envelope with a scheme identifier, and each scheme in its registry is turned on by consensus parameters with its own fee. The v42 upgrade turned on Falcon-1024. After an upgrade, a user creates a key for the new scheme and rekeys the account to the new post-quantum address, so funds do not move. Falcon-512, an ML-DSA opcode, and more account schemes are in the node code but are not enabled.

## Why This Level
Algorand meets the Level 2 rule. The protocol supports Ed25519 and Falcon-1024 accounts, a new scheme needs a voted consensus upgrade, and users then opt in by rekeying.

The strongest case for Level 1 is a LogicSig account. Any user can fund an address that a TEAL program controls. The built-in Falcon-1024 check costs 1,700 of the 20,000 LogicSig budget, but it was added by consensus upgrade. There is no evidence that users can build arbitrary new verifiers from general instructions within that budget.

## Evidence
> the protocol maintains a registry of schemes, each individually gated by consensus parameters with its own fee contribution.

Source: [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/), accessed 2026-11-30.

> Your public address stays the same; from that point on, only the Falcon key can authorize its transactions.

Source: [Algorand Developer Portal: Post-Quantum Accounts](https://dev.algorand.co/concepts/accounts/post-quantum/), accessed 2026-11-30.

> This consensus upgrade release brings post-quantum (Falcon-1024) account signatures

Source: [go-algorand v5.0.0-stable release](https://github.com/algorand/go-algorand/releases/tag/v5.0.0-stable), accessed 2026-11-30.

> Crypto: add Falcon-512 support alongside Falcon-1024

Source: [go-algorand v5.1.1-stable release, Not Yet Enabled section](https://github.com/algorand/go-algorand/releases/tag/v5.1.1-stable), accessed 2026-11-30.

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
