# Cosmos Hub

## Rated Path

The rated path is a user transaction that spends native ATOM on Cosmos Hub. Gaia applies its account signature checks before processing the transaction. Validator keys and features on other Cosmos SDK chains are separate.

## Approach

The Hub's transaction code supports secp256k1 ECDSA, Ed25519, and P-256. The Cosmos SDK defines ML-DSA-65 account keys as a separate type. Cosmos Hub must adopt the verifier through a coordinated Gaia upgrade. Users opt in by moving ATOM to a new address for the selected scheme.

## Why This Level

This meets Level 2. Gaia supports multiple user schemes, and a coordinated upgrade is required to add another. The case for Level 3 counts only the secp256k1 accounts exposed by standard wallets. The Hub verifier and its Ed25519 account record show wider protocol support. The case for Level 1 uses permissionless CosmWasm contracts. Contracts can hold ATOM behind a custom rule, but the gas schedule alone does not establish a practical full custom-signature spend.

## Evidence

> This pr allows the usage of ed25519 keys for signatures.

Source: [Cosmos SDK Ed25519 User Signature Change](https://github.com/cosmos/cosmos-sdk/pull/24030), accessed 2026-11-30.

> There is no in-place migration for accounts by design.

Source: [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md), accessed 2026-11-30.

> Upgrading to 0.55 is sufficient, but every validator and node must run it: a binary built with an older SDK cannot process ML-DSA signatures.

Source: [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md), accessed 2026-11-30.

## Sources
- [Cosmos Hub Software Versions](https://docs.cosmos.network/hub/latest/start/versions): Maps Hub deployments to Gaia versions.
- [Gaia 29.1 Transaction Verification Wiring](https://raw.githubusercontent.com/cosmos/gaia/v29.1.0/app/app.go): Shows which transaction signature handler Gaia uses.
- [Cosmos SDK 0.53.8 Crypto Key Registration](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/crypto/codec/proto.go): Registers the public key types.
- [Cosmos SDK 0.53.8 Transaction Signature Verification](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.8/x/auth/ante/sigverify.go): Defines checks and gas charges for user signatures.
- [Cosmos SDK Ed25519 User Signature Change](https://github.com/cosmos/cosmos-sdk/pull/24030): Adds Ed25519 support to user transaction validation.
- [Cosmos Hub Mainnet Ed25519 Account Record](https://cosmos-api.polkachu.com/cosmos/auth/v1beta1/accounts/cosmos1h0j4akdjustw9vmuzwa7a8xku7hrz3cky5p70h): Records an ordinary Hub account with an Ed25519 public key.
- [Cosmos SDK 0.55.0 Release](https://github.com/cosmos/cosmos-sdk/releases/tag/v0.55.0): Documents ML-DSA-65 support and the coordinated upgrade requirement.
- [Cosmos SDK ML-DSA Account Guide](https://docs.cosmos.network/sdk/latest/keys/create-ml-dsa-account.md): Explains account signing, address changes, and node requirements.
- [Cosmos Quarterly Hub and SDK Upgrade Update](https://forum.cosmos.network/t/cosmos-quarterly-2-q3-26-hardening-interop-and-the-hub-tokenomics-roadmap/17517): Explains the relationship between Hub work and SDK upgrades.
- [Gaia Upgrade and CosmWasm Dependency Update](https://forum.cosmos.network/t/hub-weekly-update-23-november-5-2026/17540): Describes dependencies that affect Hub adoption.
- [Hub Proposal 1007](https://forum.cosmos.network/t/proposal-1007-passed-enable-permissionless-cosmwasm-smart-contract-deployment-on-cosmos-hub/15904): Records the decision to permit CosmWasm deployment.
- [Wasmd 0.60.10 Default Gas Schedule](https://raw.githubusercontent.com/CosmWasm/wasmd/v0.60.10/x/wasm/types/gas_register.go): Defines gas accounting for contracts.
- [CosmWasm ML-DSA-65 Host API Proposal](https://github.com/CosmWasm/cosmwasm/issues/2716): Tracks a proposed contract host verifier, separate from account keys.
- [Gaia 27 Testnet Bank Multisend Gas Study](https://forum.cosmos.network/t/empirical-study-bank-multi-send-gas-surcharge-in-gaia-v27-0-0/16814): Provides a testnet gas reference for bank transfers.

## Watch List
- [Gaia Releases](https://github.com/cosmos/gaia/releases): Check for the SDK dependency bump, key registration, and network upgrade instructions.
- [Cosmos Hub Forum](https://forum.cosmos.network/latest.rss): Check for Hub governance proposals and activation notices that cover account signatures.
- [Cosmos SDK Releases](https://github.com/cosmos/cosmos-sdk/releases): Check for changes to new key types, fee rules, and signing tools.
- [CosmWasm ML-DSA-65 Host API Proposal](https://github.com/CosmWasm/cosmwasm/issues/2716): Check for a metered implementation and distinguish host support from a guest verifier.

## Open Questions
- Which Gaia upgrade and wallet releases will support ML-DSA-65 account transactions on Cosmos Hub?
- What does a complete ATOM spend with a guest verifier cost under the Hub's gas and size limits?
