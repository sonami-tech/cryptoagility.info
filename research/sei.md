# Sei

## Rated Path
The rated path is a legacy Cosmos bank send of native SEI. The signer can pay the fee with the same Cosmos account. The path does not require an EVM account. Ordinary EVM transactions use secp256k1 ECDSA.

## Approach
The Cosmos signer field carries a typed public key that must match the account address. The node registers and verifies P-256 and Sr25519 keys through the standard Cosmos path. SIP-3 proposes removing that path. SIP-5 proposes a separate ML-DSA-44 design for EVM accounts, with key bindings, new transaction types, and a way to turn off classical signing.

## Why This Level
Level 2 reuses the live Cosmos signer field, bank-send message, and fee debit. Sei v6.8.0 decodes P-256 and Sr25519 in the same signer field, checks the stored key, and charges fees through the same Cosmos handler. A new key type can use that path through a normal node upgrade.

The strongest case for Level 3 is the EVM-only design in SIP-3. If native Cosmos sends close, SIP-5’s new EVM transaction format is the first change needed for the proposed scheme. The P-256 precompile is not part of native EVM sender validation.

## Evidence
> Every EVM account is secured by ECDSA over the secp256k1 curve.

Source: [Sei Labs SIP-5 Explanation](https://www.seilabs.io/research/sip-5-a-post-quantum-upgrade-path-for-sei), accessed 2026-11-30.

> case *sr25519.PubKey:

Source: [Legacy Cosmos Signature Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/x/auth/ante/sigverify.go), accessed 2026-11-30.

> The initial algorithm profile is ML-DSA-44 as standardized in FIPS 204.

Source: [SIP-5](https://raw.githubusercontent.com/sei-protocol/sips/676d79f7cf8d8c7f4d72976829acbc2454004eaa/sips/sip-5.md), accessed 2026-11-30.

> The network will support EVM-only transactions going forward.

Source: [SIP-3](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-3.md), accessed 2026-11-30.

> `pubKey does not match signer address %s with signer index: %d`

Source: [Sei Cosmos Signer Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante/cosmos_checktx.go#L201-L209), accessed 2026-11-30.

> `if err := ChargeFees(ctx, tx, accountKeeper, bankKeeper, pk); err != nil {`

Source: [Sei Cosmos Transaction Execution](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante/cosmos_delivertx.go#L44-L62), accessed 2026-11-30.

## Sources
- [Network Guide](https://docs.sei.io/learn/dev-chains): Identifies Sei mainnet.
- [Sei Labs SIP-5 Explanation](https://www.seilabs.io/research/sip-5-a-post-quantum-upgrade-path-for-sei): Explains the proposed account migration.
- [SIP-5](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-5.md): Specifies ML-DSA-44, new EVM transaction types, the key registry, and cutoff rules. The evidence quote uses the pinned proposal.
- [SIP-3](https://raw.githubusercontent.com/sei-protocol/sips/main/sips/sip-3.md): Defines the plan to retire Cosmos transactions.
- [P-256 Guide](https://docs.sei.io/evm/precompiles/p256-precompile): Describes the built-in check for EVM contracts.
- [v6.2.0 Changelog](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.2.0/CHANGELOG.md): Records the return of the P-256 contract verifier.
- [v6.2.0 Release](https://github.com/sei-protocol/sei-chain/releases/tag/v6.2.0): Links the changelog and tagged node code.
- [v6.8.0 Release](https://github.com/sei-protocol/sei-chain/releases/tag/v6.8.0): Documents Cosmos transaction broadcast routes after gRPC removal.
- [Sei Application Ante Handler](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante.go): Connects legacy key checks to the Cosmos transaction path.
- [Legacy Cosmos Key Codec](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/crypto/codec/proto.go): Registers P-256 and sr25519 for decoding.
- [Legacy Cosmos Signature Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/x/auth/ante/sigverify.go): Lists accepted key types in the legacy verifier.
- [Fireblocks Labs ML-DSA Benchmark](https://raw.githubusercontent.com/fireblocks-labs/evm-ml-dsa-verifier/main/README.md): Measures Solidity verification, not a Sei payment.
- [Sei Cosmos Signer Checks](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante/cosmos_checktx.go): Checks the key against the signer address and calls the shared key verification code.
- [Sei Cosmos Transaction Execution](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/app/ante/cosmos_delivertx.go): Runs the Cosmos signer and fee checks before executing the transaction.
- [Sei Bank Send Handler](https://raw.githubusercontent.com/sei-protocol/sei-chain/v6.8.0/sei-cosmos/x/bank/keeper/msg_server.go#L26-L48): Shows the native bank send used by the rated path.
- [Sei SIP-03 Migration Guide](https://docs.sei.io/learn/sip-03-exchange-migration): Documents native Cosmos transfers and distinguishes them from disabled IBC transfers.
- Launch Key Check (December 5, 2026): sei-cosmos v0.1.376 already accepted P-256 and sr25519 before pacific-1 genesis on May 22, 2023. Both are launch schemes. No finished addition exists.

## Watch List
- [Sei Improvement Proposals](https://github.com/sei-protocol/sips/tree/main/sips): Check for changes to SIP-3, SIP-5, and later signing specifications.
- [SIP-5 Discussion](https://github.com/sei-protocol/sips/discussions/15): Check for implementation links, gas benchmarks, and wallet feedback.
- [Sei Chain Releases](https://github.com/sei-protocol/sei-chain/releases): Check for Cosmos transaction removal or a native post-quantum transaction type.
- [Sei Governance](https://seistream.app/proposals): Check for votes that change legacy transaction support or set signing activation heights.

## Open Questions
- Which upgrade will end native Cosmos bank sends under SIP-3?
- Is there active work on an implementation or a test network for SIP-5, beyond the published draft specification?
