# Injective

## Rated Path
The rated path is an ordinary Cosmos SDK transaction that moves native INJ. The wallet guide documents Ethereum-style secp256k1 ECDSA for user accounts. The earlier public node code also permits Ed25519 in the Cosmos handler. Validator signatures and EVM contract checks are separate.

## Approach
In the published v1.20.0 handler, the normal Cosmos path checks the account’s public key, charges verification gas by key type, and uses the same fee deduction for each type. Injective stopped publishing node source before the v1.21.0 upgrade. Its quantum infrastructure announcement does not specify ordinary user signing.

## Why This Level
Level 2 is retained but not confirmed. The candidate reused rule is that the account’s registered key authorizes an ordinary Cosmos transaction and the same fee rule applies, as shown by the published handler. The deployed handler is not public, and no live Ed25519-only spend that pays its own fee was verified. The strongest case for None is that public wallet docs show only secp256k1 and the infrastructure announcement gives no native signing design.

## Evidence
> Injective defines its custom `Account` type that uses Ethereum's ECDSA secp256k1 curve for keys.

Source: [Injective Account Guide](https://docs.injective.network/defi/wallet/accounts), accessed 2026-11-30.

> case *ed25519.PubKey:

Source: [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go), accessed 2026-11-30.

> authante.NewSigGasConsumeDecorator(ak, DefaultSigVerificationGasConsumer),

Source: [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go), accessed 2026-11-30.

> Starting from `09-09-2026` source code will no longer be published.

Source: [Injective v1.21.0 Mainnet Release](https://github.com/InjectiveFoundation/injective-core/releases/tag/v1.21.0-1794954936), accessed 2026-11-30.

## Sources
- [Injective Account Guide](https://docs.injective.network/defi/wallet/accounts): Identifies the wallet default and separates user and validator keys.
- [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go): Shows that the ordinary Cosmos path accepts Ed25519 in a published mainnet release.
- [Injective Core Upgrade Guide](https://docs.injective.network/infra/validator-mainnet/canonical-chain-upgrade-v1.20.0.md): Connects the tagged handler to a mainnet upgrade.
- [Audit Snapshot Transaction Handler](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/app/ante/ante.go): Shows the same allowance for Ed25519 in the audited code.
- [Audit Snapshot Signature Checks](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/app/ante/sig_verification.go): Shows that the ordinary checks use the account's public key.
- [Audit Snapshot Codec](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/codec/codec.go): Registers standard SDK and Injective key types.
- [Native EVM Launch](https://injective.com/blog/welcome-to-the-injective-era-native-evm-mainnet-launch-opens-new-frontiers-for-finance): Describes the EVM execution path.
- [Quantum-Resistant Infrastructure Announcement](https://x.com/injective/status/2109620612054253814): Announces work without specifying user signing.
- [EVM Equivalence](https://docs.injective.network/developers-evm/evm-equivalence.md): Lists gas units for smart-account setup and ordinary transfers.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Gives the software verification benchmark, not a full Injective payment cost.
- [Injective v1.21.0 Mainnet Release](https://github.com/InjectiveFoundation/injective-core/releases/tag/v1.21.0-1794954936): States that Injective no longer publishes the node source.

## Watch List
- [Injective Core Releases](https://github.com/InjectiveFoundation/injective-core/releases): Check release notes for native key types and signature verification changes.
- [Injective Governance](https://injhub.com/proposals/): Check for transaction signing proposals and activation votes.
- [Injective Blog](https://injective.com/blog): Check announcements for a user-signing scope, specification, or test network.
- [Account Guide](https://docs.injective.network/defi/wallet/accounts): Compare the list of user keys against the node releases.

## Open Questions
- Can users show an Ed25519 spend on mainnet under the deployed node rules?
- Does the quantum-resistant infrastructure work cover user signing or only other chain components? The announcement gives no public design or test evidence for the rated path.
