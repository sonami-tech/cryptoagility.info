# Injective

## Rated Path
The rated path is a native transaction that moves user funds. The default wallet uses Ethereum-style secp256k1 ECDSA. The published Cosmos transaction handler also accepts Ed25519 account keys. Validator keys and contract checks are separate.

## Approach
The node recognizes specific key types on the native Cosmos path. A new native scheme needs a network upgrade. An EVM smart account can instead check a signature in contract code. The Daimo reference P-256 verifier costs about 330,000 gas for the check alone.

## Why This Level
Level 2 fits the published node design: more than one account scheme is accepted, but adding one requires an upgrade. The wallet guide describes only the default secp256k1 scheme. A practical smart-account spend with an arbitrary verifier would make the case for Level 1.

## Evidence
> Injective defines its custom `Account` type that uses Ethereum's ECDSA secp256k1 curve for keys.

Source: [Injective Account Guide](https://docs.injective.network/defi/wallet/accounts), accessed 2026-11-30.

> case *ed25519.PubKey:

Source: [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go), accessed 2026-11-30.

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

## Watch List
- [Injective Core Releases](https://github.com/InjectiveFoundation/injective-core/releases): Check release notes for native key types and signature verification changes.
- [Injective Governance](https://injhub.com/proposals/): Check for transaction signing proposals and activation votes.
- [Injective Blog](https://injective.com/blog): Check announcements for a user-signing scope, specification, or test network.
- [Account Guide](https://docs.injective.network/defi/wallet/accounts): Compare the list of user keys against the node releases.

## Open Questions
- Can users show an Ed25519 spend on mainnet under the deployed node rules?
- Does the quantum-resistant infrastructure work cover user signing or only other chain components? The announcement gives no public design or test evidence for the rated path.
