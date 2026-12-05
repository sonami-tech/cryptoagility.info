# Injective

## Rated Path
The rated path is an ordinary Cosmos SDK transaction that moves native INJ. Mainnet records show that Cosmos and Ethereum-style secp256k1 ECDSA keys can each authorize a send and pay its fee. The last public node code also permits Ed25519 in the Cosmos handler. Validator signatures, bridge keys, and EVM contract checks are separate.

## Approach
In the published v1.20.0 handler, the normal Cosmos path checks the account’s public key, charges verification gas by key type, and uses the same fee deduction for each type. Injective stopped publishing node source code on September 9, 2026. Its quantum infrastructure announcement does not specify ordinary user signing.

## Why This Level
Level 2 applies. The last public mainnet handler, v1.20.3-safeharbor.2, is the evidence: the account's stored key authorizes an ordinary Cosmos transaction, and the same fee rule applies to each key type, including Ed25519. Published code keeps counting after a chain closes its source, until public evidence shows the path changed. No live Ed25519-only spend was verified, so Ed25519 does not count toward the current schemes. This matches Celestia and ASI Alliance, which are Level 2 on code alone.

Progress is No Public Plan. Injective first announced quantum-resistant infrastructure in reply to a call to move users' funds away from exposed keys. It later said development was underway. The context points to user funds, and the scope for user signatures is still open. Where It Stands shows Post-Quantum Announced. The CypherOS testnet covers transfer privacy.

## Evidence
> Injective defines its custom `Account` type that uses Ethereum's ECDSA secp256k1 curve for keys.

Source: [Injective Account Guide](https://docs.injective.network/defi/wallet/accounts), accessed 2026-11-30.

> case *ed25519.PubKey:

Source: [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go), accessed 2026-11-30.

> authante.NewSigGasConsumeDecorator(ak, DefaultSigVerificationGasConsumer),

Source: [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go), accessed 2026-11-30.

> Starting from `09-09-2026` source code will no longer be published.

Source: [Injective v1.20.4 Mainnet Release](https://github.com/InjectiveFoundation/injective-core/releases/tag/v1.20.4-1789748350), accessed 2026-12-03.

> Quantum-proof infra is coming to Injective

Source: [Injective Reply About Quantum Protection](https://x.com/injective/status/2107989312520536513), accessed 2026-12-02.

> Quantum-resistant infrastructure is coming to $INJ Development is officially in progress

Source: [Injective Quantum Announcement](https://x.com/injective/status/2109620612054253814), accessed 2026-12-02.

## Sources
- [Injective Account Guide](https://docs.injective.network/defi/wallet/accounts): Identifies the wallet default and separates user and validator keys.
- [Injective Core Transaction Handler](https://raw.githubusercontent.com/InjectiveFoundation/injective-core/v1.20.0/injective-chain/app/ante/ante.go): Shows that the ordinary Cosmos path accepts Ed25519 in a published mainnet release.
- [Injective Core Upgrade Guide](https://docs.injective.network/infra/validator-mainnet/canonical-chain-upgrade-v1.20.0.md): Connects the tagged handler to a mainnet upgrade.
- [Audit Snapshot Transaction Handler](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/app/ante/ante.go): Shows the same allowance for Ed25519 in the audited code.
- [Audit Snapshot Signature Checks](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/app/ante/sig_verification.go): Shows that the ordinary checks use the account's public key.
- [Audit Snapshot Codec](https://raw.githubusercontent.com/code-423n4/2026-02-injective/main/injective-chain/codec/codec.go): Registers standard SDK and Injective key types.
- [Native EVM Launch](https://injective.com/blog/welcome-to-the-injective-era-native-evm-mainnet-launch-opens-new-frontiers-for-finance): Describes the EVM execution path.
- [Injective Reply About Quantum Protection](https://x.com/injective/status/2107989312520536513): Shows that the first announcement answered a call to protect users' funds.
- [Quantum-Resistant Infrastructure Announcement](https://x.com/injective/status/2109620612054253814): Confirms development and leaves the scope open.
- [EVM Equivalence](https://docs.injective.network/developers-evm/evm-equivalence.md): Lists gas units for smart-account setup and ordinary transfers.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Gives the software verification benchmark, not a full Injective payment cost.
- [Injective v1.20.4 Mainnet Release](https://github.com/InjectiveFoundation/injective-core/releases/tag/v1.20.4-1789748350): Gives the cutoff for node source publication.

- [Last Public Mainnet Handler](https://github.com/InjectiveFoundation/injective-core/blob/v1.20.3-safeharbor.2/injective-chain/app/ante/ante.go#L199-L256): Shows the Ed25519 gas branch in the last mainnet release with published node source.
- [Cosmos Key Transfer](https://sentry.lcd.injective.network/cosmos/tx/v1beta1/txs/427271ABCD693D010A5F5C0FB597ABAD0BB42ECAA923E52AAE52A99493909283): Records a Cosmos secp256k1 key paying for its own INJ send.
- [Ethereum-Style Key Transfer](https://sentry.lcd.injective.network/cosmos/tx/v1beta1/txs/6B2BDA56601DCE6E7508AEAB7E6448CB38D7C4BD0A15205DFAD9B9A0EFABC5D5): Records an Ethereum-style key paying for its own INJ send.
- [Mainnet Upgrade Record](https://injective-rest.publicnode.com/cosmos/upgrade/v1beta1/applied_plan/v1.20.3-safeharbor.2): Records deployment of the last mainnet release with published node source.
- Ed25519 Check (December 5, 2026): The custom signature check accepts Ed25519 in the earliest public commit from November 18, 2022. Mainnet launched in November 2021 with no public code, so whether Ed25519 was there at launch is unverified. No Ed25519 transfer is confirmed.

## Watch List
- [Injective Core Releases](https://github.com/InjectiveFoundation/injective-core/releases): Check release notes for native key types and signature verification changes.
- [Injective Governance](https://injhub.com/proposals/): Check for transaction signing proposals and activation votes.
- [Injective Blog](https://injective.com/blog): Check announcements for a user-signing scope, specification, or test network.
- [Account Guide](https://docs.injective.network/defi/wallet/accounts): Compare the list of user keys against the node releases.

## Open Questions
- Can a current mainnet account send native INJ and pay its own fee using only Ed25519?
- Will Injective publish a proposal, specification, or testnet for replacing user account signatures?
