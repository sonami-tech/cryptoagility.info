# Bitcoin SV

## Rated Path
Ordinary BSV payments spend transaction outputs locked to a secp256k1 ECDSA key. The locking script sets the rules for spending each output.

## Approach
A new built-in signature check would require a change to consensus rules. Chronicle changed which transaction digest a signature can cover and expanded Script. It did not add a new signature scheme.

## Why This Level
None fits the ordinary payment path: it has one built-in scheme and no official migration plan in the protocol sources. Custom Script locks are the strongest case for Level 1. An 8,451-byte mainnet spend used a one-time WOTS-16 signature with an ECDSA check. A local ML-DSA-44 payment took 508,700 bytes and used raised node policy limits. These examples show that costs vary by scheme and leave practical use of arbitrary schemes unproven.

## Evidence
> Note that the secp256k1 elliptic curve is used for the verification with the given public key.

Source: [OP_CHECKSIG](https://hub.bsvblockchain.org/wiki/bitcoin-script-and-opcodes/script/op-checksig), accessed 2026-11-30.

> This release is a hard fork which includes changes to the BSV protocol.

Source: [Bitcoin SV Node v1.2.0 Release Notes](https://github.com/bitcoin-sv/bitcoin-sv/releases/tag/v1.2.0), accessed 2026-11-30.

> The fixed-key payment lock is about 252 kB in the measured fixtures.

Source: [4thGraph ML-DSA-44 Test Report](https://github.com/linzhm/4thGraph/blob/main/projects/ml-dsa/README.md#use-cases-and-trade-offs), accessed 2026-11-30.

## Sources
- [OP_CHECKSIG](https://hub.bsvblockchain.org/wiki/bitcoin-script-and-opcodes/script/op-checksig): Describes the built-in signature check.
- [Bitcoin SV Node v1.2.0 Release Notes](https://github.com/bitcoin-sv/bitcoin-sv/releases/tag/v1.2.0): Describes the restored digest and Script changes.
- [Protocol Upgrade History](https://protocol.bsvblockchain.org/specification/upgrade-history): Separates consensus rules from relay policy and records the scope of Chronicle.
- [WhatsOnChain Block Record](https://api.whatsonchain.com/v1/bsv/main/block/height/943816): Confirms the activation block exists on mainnet.
- [4thGraph ML-DSA-44 Test Report](https://github.com/linzhm/4thGraph/blob/main/projects/ml-dsa/README.md): Reports local payment validation, node settings, and transaction sizes.
- [BSV Quantum Vault](https://github.com/agreatopportunity/Quantum-Bitcoin-Vault#-mainnet-proven): Describes one-time WOTS-16 verification with an ECDSA check.
- [WhatsOnChain Vault Spend](https://api.whatsonchain.com/v1/bsv/main/tx/hash/1cd4c9f57691237ec263d8b2515a67e4d8797a99b027135f479a0a191e775a4c): Confirms the mainnet spend and its size.

## Watch List
- [Bitcoin SV Node Releases](https://github.com/bitcoin-sv/bitcoin-sv/releases): Check release notes for signature opcodes and relay policy changes.
- [Protocol Updates](https://github.com/bitcoin-sv-specs/protocol/tree/master/updates): Check new specifications for signing rules or migration plans.
- [4thGraph Payment Measurements](https://github.com/linzhm/4thGraph/tree/main/projects/ml-dsa/versions): Check new benchmarks for smaller spends or evidence of mainnet relay.

## Open Questions
- Which other signature schemes can relay and settle at practical cost under ordinary node and miner policy?
