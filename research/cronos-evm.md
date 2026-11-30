# Cronos EVM

## Rated Path

The rated path is a native CRO bank send on Cronos EVM through its Cosmos SDK transaction format. It moves the chain's own balance without a contract. The same chain has a separate Ethereum transaction format for EVM accounts.

## Approach

Cronos EVM sends Cosmos-format transactions through the Cosmos SDK signature checks. The pinned SDK includes verification paths for secp256k1, P-256, and Ed25519. Ethereum-style externally owned accounts use secp256k1 ECDSA. A chain upgrade can add Cosmos key types or change the EVM transaction format. The v1.9 design specifies opt-in ML-DSA-65 for Cosmos accounts. Cronos also names draft EIP-8141 as a migration path for Ethereum-style validation.

## Why This Level

Level 2 fits the Cosmos path because native bank sends use a verifier that handles more than one key type. Users choose from the installed types, and adding one requires a chain upgrade. An EVM-only rating would favor Level 3: ordinary Ethereum accounts have one scheme and Cronos has named a migration path. Separate smart wallets can use the P-256 precompile at 6,900 gas for the check. An experimental Falcon-512 check on a reference EVM costs about 500,000 gas including transaction overhead. These contract checks leave native transaction signing rules unchanged.

## Evidence

> `return authante.DefaultSigVerificationGasConsumer(meter, sig, params)`

Source: [Ethermint v0.24.0 Signature Gas Check](https://raw.githubusercontent.com/crypto-org-chain/ethermint/v0.24.0/evmd/ante/ante.go), accessed 2026-11-30.

> Accounts and transactions use ECDSA over secp256k1, as on Ethereum.

Source: [Cronos Network v1.9 Design](https://blog.cronos.com/p/whats-coming-on-cronos-network-v19), accessed 2026-11-30.

> The keyring can create and recover ml_dsa_65 accounts, and the chain can verify their transactions.

Source: [Cronos Network v1.9 Design](https://blog.cronos.com/p/whats-coming-on-cronos-network-v19), accessed 2026-11-30.

## Sources

- [Cronos EVM v1.8 Mainnet Upgrade](https://blog.cronos.com/p/cronos-evm-mainnet-v18-upgrade): Lists Osaka and the SDK upgrade.
- [Cronos v1.8 Application](https://raw.githubusercontent.com/crypto-org-chain/cronos/v1.8.0/app/app.go): Wires the bank module and selects Ethermint's signature gas check.
- [Cronos v1.8 Dependencies](https://raw.githubusercontent.com/crypto-org-chain/cronos/v1.8.0/go.mod): Pins the SDK, Ethermint, and EVM engine in the release.
- [Ethermint Transaction Paths](https://raw.githubusercontent.com/crypto-org-chain/ethermint/v0.24.0/evmd/ante/handler_options.go): Shows how Cosmos and Ethereum transactions take separate validation paths.
- [Ethermint v0.24.0 Signature Gas Check](https://raw.githubusercontent.com/crypto-org-chain/ethermint/v0.24.0/evmd/ante/ante.go): Delegates ordinary Cosmos key gas checks to the SDK.
- [Pinned Cosmos SDK Signature Checks](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/1e7193afaaf8/x/auth/ante/sigverify.go): Includes the Ed25519, P-256, and secp256k1 key types in the SDK gas check.
- [Cronos Network v1.9 Design](https://blog.cronos.com/p/whats-coming-on-cronos-network-v19): Separates the two account paths and describes ML-DSA-65 and the EIP-8141 plan.
- [Cronos v1.9 Migration Change](https://github.com/crypto-org-chain/cronos/commit/905073bf9b1094bce98ca6b204c365f463ba4500): Defines the ML-DSA-65 signature gas charge.
- [Cronos Account Abstraction Guide](https://docs.cronos.com/for-dapp-developers/dev-tools-and-integrations/account-abstraction-experimental): Gives deployments for separate smart wallets.
- [Cronos EVM Precompiles](https://raw.githubusercontent.com/crypto-org-chain/go-ethereum/663dca6c618e/core/vm/contracts.go): Registers P-256 verification in the Osaka contract precompile set.
- [EIP-7951](https://eips.ethereum.org/EIPS/eip-7951): Defines the P-256 precompile and its gas charge.
- [Draft EIP-8141](https://eips.ethereum.org/EIPS/eip-8141): Specifies the proposed EVM account validation format.
- [ZKNox ETHFALCON](https://github.com/ZKNoxHQ/ETHFALCON): Gives the experimental Falcon-512 reference benchmark.

## Watch List

- [Cronos Releases](https://github.com/crypto-org-chain/cronos/releases): Check release notes for new key types, upgrade heights, and changes to account validation.
- [Cronos Blog](https://blog.cronos.com/feed): Follow the feed for upgrade proposals and mainnet activation notices.
- [Cronos Migration Guides](https://github.com/crypto-org-chain/cronos/tree/main/docs/migrations): Compare new guides for account key types, signature costs, and migration steps.
- [Draft EIP-8141](https://eips.ethereum.org/EIPS/eip-8141): Track changes to validation rules, proposal status, and compatibility with existing accounts.
- [Cronos Account Abstraction Guide](https://docs.cronos.com/for-dapp-developers/dev-tools-and-integrations/account-abstraction-experimental): Check for new wallet deployments and any change to which key can authorize a send.

## Open Questions

- Which public wallets can generate non-secp256k1 Cosmos keys and complete a mainnet CRO bank send? The SDK code establishes verifier support. A confirmed send would establish end-to-end use.
- How will an existing EVM account retire its original ECDSA key if Cronos adopts EIP-8141?
