# Sei

## Rated Path
The rated path is a native user transaction that moves funds. Ordinary EVM accounts use secp256k1 ECDSA. The legacy Cosmos signature checks allow P-256 and sr25519 keys. The EVM P-256 verifier serves contracts.

## Approach
A protocol upgrade adds native signing schemes. SIP-5 specifies ML-DSA-44 key binding and a new EVM transaction type. The design keeps existing addresses and lets governance set a cutoff for classical EVM signatures.

## Why This Level
Level 2 fits while native Cosmos transactions can use the extra schemes. SIP-3 is the strongest case for Level 3: if the Cosmos path closes before SIP-5 adds another native scheme, EVM accounts have one fixed scheme and an upgrade path. Contract verification alone does not show practical cost for arbitrary schemes. A Fireblocks Labs EVM benchmark for one ML-DSA-44 check is about 1.23 million gas before transaction costs.

## Evidence
> Every EVM account is secured by ECDSA over the secp256k1 curve.

Source: [Sei Labs SIP-5 Explanation](https://www.seilabs.io/research/sip-5-a-post-quantum-upgrade-path-for-sei), accessed 2026-11-30.

> case *sr25519.PubKey:

Source: [Legacy Cosmos Signature Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/x/auth/ante/sigverify.go), accessed 2026-11-30.

> The initial algorithm profile is ML-DSA-44 as standardized in FIPS 204.

Source: [SIP-5](https://raw.githubusercontent.com/sei-protocol/sips/676d79f7cf8d8c7f4d72976829acbc2454004eaa/sips/sip-5.md), accessed 2026-11-30.

> The network will support EVM-only transactions going forward.

Source: [SIP-3](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-3.md), accessed 2026-11-30.

## Sources
- [Network Guide](https://docs.sei.io/learn/dev-chains): Identifies Sei mainnet.
- [Sei Labs SIP-5 Explanation](https://www.seilabs.io/research/sip-5-a-post-quantum-upgrade-path-for-sei): Explains the proposed account migration.
- [SIP-5](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-5.md): Specifies ML-DSA-44, the key registry, and cutoff rules. The evidence quote uses the pinned proposal.
- [SIP-3](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-3.md): Defines the plan to retire Cosmos transactions.
- [P-256 Guide](https://docs.sei.io/evm/precompiles/p256-precompile): Describes the built-in check for EVM contracts.
- [v6.2.0 Changelog](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.2.0/CHANGELOG.md): Records the return of the P-256 contract verifier.
- [v6.2.0 Release](https://github.com/sei-protocol/sei-chain/releases/tag/v6.2.0): Links the changelog and tagged node code.
- [v6.8.0 Release](https://github.com/sei-protocol/sei-chain/releases/tag/v6.8.0): Documents Cosmos transaction broadcast routes after gRPC removal.
- [Sei Application Ante Handler](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante.go): Connects legacy key checks to the Cosmos transaction path.
- [Legacy Cosmos Key Codec](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/crypto/codec/proto.go): Registers P-256 and sr25519 for decoding.
- [Legacy Cosmos Signature Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/x/auth/ante/sigverify.go): Lists accepted key types in the legacy verifier.
- [Fireblocks Labs ML-DSA Benchmark](https://raw.githubusercontent.com/fireblocks-labs/evm-ml-dsa-verifier/main/README.md): Measures Solidity verification, not a Sei payment.

## Watch List
- [Sei Improvement Proposals](https://github.com/sei-protocol/sips/tree/main/sips): Check for changes to SIP-3, SIP-5, and later signing specifications.
- [SIP-5 Discussion](https://github.com/sei-protocol/sips/discussions/15): Check for implementation links, gas benchmarks, and wallet feedback.
- [Sei Chain Releases](https://github.com/sei-protocol/sei-chain/releases): Check for Cosmos transaction removal or a native post-quantum transaction type.
- [Sei Governance](https://seistream.app/proposals): Check for votes that change legacy transaction support or set signing activation heights.

## Open Questions
- Which legacy key types can still authorize a mainnet spend, and which upgrade will end that path?
- Is there active work on an implementation or a test network for SIP-5, beyond the published draft specification?
