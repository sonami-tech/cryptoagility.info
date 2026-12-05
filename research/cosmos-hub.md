# Cosmos Hub

## Rated Path

The rated path is a bank send that spends native ATOM. Gaia checks the sender’s account key and the first signer pays the fee by default. Validator signatures are separate.

## Approach

Gaia uses the Cosmos SDK to check that a public key matches the signer address and to verify the signature with the stored account key. A coordinated Gaia upgrade can add a key type. The SDK’s ML-DSA-65 design uses a fresh address and the ordinary bank send to move funds into and out of it.

## Why This Level

Level 2 fits. Gaia reuses the rule that verifies a bank send with the account’s stored key and charges the first signer by default. The SDK change that Gaia adopted allowed Ed25519 in this same path. A mainnet account record shows a stored Ed25519 key. The strongest case for Level 3 is that ML-DSA needs a new address, but the SDK guide shows that the new address can spend and pay fees with the same bank-send rules.

## Evidence

> This pr allows the usage of ed25519 keys for signatures.

Source: [Cosmos SDK Ed25519 User Signature Change](https://github.com/cosmos/cosmos-sdk/pull/24030), accessed 2026-11-30.

> There is no in-place migration for accounts by design.

Source: [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md), accessed 2026-11-30.

> Upgrading to 0.55 is sufficient, but every validator and node must run it: a binary built with an older SDK cannot process ML-DSA signatures.

Source: [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md), accessed 2026-11-30.

> // use first signer as default if no payer specified

Source: [Cosmos SDK 0.53.8 Transaction Builder](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/x/auth/tx/builder.go#L210-L226), accessed 2026-11-30.

> pubKey does not match signer address

Source: [Cosmos SDK 0.53.8 Transaction Signature Verification](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/x/auth/ante/sigverify.go#L98-L103), accessed 2026-11-30.

## Sources
- [Gaia 29.1 Account and Fee Checks](https://raw.githubusercontent.com/cosmos/gaia/v29.1.0/ante/ante.go): Applies the SDK account signature and fee deduction rules.
- [Cosmos Hub Software Versions](https://docs.cosmos.network/hub/latest/start/versions): Maps Hub deployments to Gaia versions.
- [Gaia 29.1 Transaction Verification Wiring](https://raw.githubusercontent.com/cosmos/gaia/v29.1.0/app/app.go): Shows which transaction signature handler Gaia uses.
- [Cosmos SDK 0.53.8 Crypto Key Registration](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/crypto/codec/proto.go): Registers the public key types.
- [Cosmos SDK 0.53.8 Transaction Signature Verification](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/x/auth/ante/sigverify.go): Defines checks and gas charges for user signatures.
- [Cosmos SDK Ed25519 User Signature Change](https://github.com/cosmos/cosmos-sdk/pull/24030): Adds Ed25519 support to user transaction validation.
- [Cosmos Hub Mainnet Ed25519 Account Record](https://cosmos-rest.publicnode.com/cosmos/auth/v1beta1/accounts/cosmos1h0j4akdjustw9vmuzwa7a8xku7hrz3cky5p70h): Records an ordinary Hub account with an Ed25519 public key.
- [Cosmos SDK 0.55.0 Release](https://github.com/cosmos/cosmos-sdk/releases/tag/v0.55.0): Documents ML-DSA-65 support and the coordinated upgrade requirement.
- [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md): Explains account signing, address changes, and node requirements.
- [Cosmos Quarterly Hub and SDK Upgrade Update](https://forum.cosmos.network/t/cosmos-quarterly-2-q3-26-hardening-interop-and-the-hub-tokenomics-roadmap/17517): Explains the relationship between Hub work and SDK upgrades.
- [Gaia Upgrade and CosmWasm Dependency Update](https://forum.cosmos.network/t/hub-weekly-update-23-november-5-2026/17540): Describes dependencies that affect Hub adoption.
- [Hub Proposal 1007](https://forum.cosmos.network/t/proposal-1007-passed-enable-permissionless-cosmwasm-smart-contract-deployment-on-cosmos-hub/15904): Records the decision to permit CosmWasm deployment.
- [Wasmd 0.60.10 Default Gas Schedule](https://raw.githubusercontent.com/CosmWasm/wasmd/v0.60.10/x/wasm/types/gas_register.go): Defines gas accounting for contracts.
- [CosmWasm ML-DSA-65 Host API Proposal](https://github.com/CosmWasm/cosmwasm/issues/2716): Tracks a proposed contract host verifier, separate from account keys.
- [Gaia 27 Testnet Bank Multisend Gas Study](https://forum.cosmos.network/t/empirical-study-bank-multi-send-gas-surcharge-in-gaia-v27-0-0/16814): Provides a testnet gas reference for bank transfers.
- [Cosmos SDK 0.53.8 Transaction Builder](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/x/auth/tx/builder.go): Defaults to the first signer for fee payment.
- [Cosmos SDK 0.55.0 Signature Verification](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.55.0/x/auth/ante/sigverify.go): Uses the existing account signature check for ML-DSA-65 and adds its verification charge.
- [Ed25519 Account Transfer](https://cosmos-api.w3coins.io/cosmos/tx/v1beta1/txs?query=tx.height=32502078): On August 14, 2026, at height 32,502,078, an account whose only key is Ed25519 sent 99.08 ATOM and paid a 5,000-uatom fee. The key is the Crosnest validator’s consensus key, reused as an account key. Gaia v25 enabled Ed25519 on June 30, 2025. No official Hub document explains an Ed25519 account route, so the rating is Partially Live.

## Watch List
- [Gaia Releases](https://github.com/cosmos/gaia/releases): Check for the SDK dependency bump, key registration, and network upgrade instructions.
- [Cosmos Hub Forum](https://forum.cosmos.network/latest.rss): Check for Hub governance proposals and activation notices that cover account signatures.
- [Cosmos SDK Releases](https://github.com/cosmos/cosmos-sdk/releases): Check for changes to new key types, fee rules, and signing tools.
- [CosmWasm ML-DSA-65 Host API Proposal](https://github.com/CosmWasm/cosmwasm/issues/2716): Check for a metered implementation and distinguish host support from a guest verifier.

## Open Questions
- Which Gaia upgrade and wallet releases will support ML-DSA-65 account transactions on Cosmos Hub?
- What does a complete ATOM spend with a guest verifier cost under the Hub's gas and size limits?
- P-256 (Gaia v6) and Ed25519 (Gaia v25) were added after launch. Find a confirmed self-paid transfer with either. An Ed25519 account exists, but public nodes are pruned. No Hub doc explains a route.
