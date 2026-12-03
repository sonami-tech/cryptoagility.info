# Bitcoin SV

## Rated Path

A BSV user's locking script controls the output that funds a payment and its fee. Ordinary payments use Script's built-in secp256k1 ECDSA check.

## Approach

Chronicle changed the transaction digest that a signature can cover and expanded Script. The built-in check still verifies secp256k1 signatures. Another built-in scheme would need a consensus change. Users can already compose other checks in a locking script.

## Why This Level

None fits because the protocol sources show no native signature migration. The strongest case for Level 1 is a custom Script lock. A local ML-DSA-44 payment took 508,700 bytes and used raised node policy limits. The 8,451-byte mainnet WOTS-16 spend used a one-time key and retained an ECDSA check. A submission route open to any user and practical transfers with representative custom verifiers remain open.

## Evidence
> a locking script that sets the condition under which the output may later be spent.

Source: [Bitcoin SV Transaction Specification](https://protocol.bsvblockchain.org/specification/transactions), accessed 2026-11-30.

> Amount nTxFee = nValueIn - tx.GetValueOut();

Source: [Bitcoin SV Node Transaction Validation](https://raw.githubusercontent.com/bitcoin-sv/bitcoin-sv/879fc8b42168dd0e608dafd51b39c6dabad37d4d/src/validation.cpp), accessed 2026-11-30.

> Note that the secp256k1 elliptic curve is used for the verification with the given public key.

Source: [OP_CHECKSIG](https://hub.bsvblockchain.org/wiki/bitcoin-script-and-opcodes/script/op-checksig), accessed 2026-11-30.

> This release is a hard fork which includes changes to the BSV protocol.

Source: [Bitcoin SV Node v1.2.0 Release Notes](https://github.com/bitcoin-sv/bitcoin-sv/releases/tag/v1.2.0), accessed 2026-11-30.

> The fixed-key payment lock is about 252 kB in the measured fixtures.

Source: [4thGraph ML-DSA-44 Test Report](https://github.com/linzhm/4thGraph/blob/main/projects/ml-dsa/README.md#use-cases-and-trade-offs), accessed 2026-11-30.

## Sources
- [Bitcoin SV Transaction Specification](https://protocol.bsvblockchain.org/specification/transactions): Defines the output spend rule and distinguishes policy limits from consensus limits.
- [Bitcoin SV Node Transaction Validation](https://raw.githubusercontent.com/bitcoin-sv/bitcoin-sv/879fc8b42168dd0e608dafd51b39c6dabad37d4d/src/validation.cpp): Calculates the fee from the difference between input and output values.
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
