# Cronos EVM

## Rated Path

The rated path is a Cosmos-format bank send of native CRO on Cronos EVM. A user can pay the fee from the sending account without an Ethereum signature. A separate Ethereum transaction path uses secp256k1 ECDSA.

## Approach

Ethermint sends ordinary Cosmos transactions to the SDK fee and signature checks. The SDK accepts Ed25519, P-256, and secp256k1 account keys. The v1.9 design adds ML-DSA-65 to the same key codec and signature gas check. This account work is separate from the v1.9 validator key change.

## Why This Level

Level 2 reuses the Cosmos transaction signer’s typed public key and the existing bank-send and fee deduction rules. The pinned v1.9 SDK code registers ML-DSA-65 and charges for it in the same verifier path as Ed25519. The key must match the signer address, and a send can use that key alone. Cronos can enable it through a normal node upgrade.

The strongest case for Level 3 is the separate Ethereum path. Cronos names EIP-8141, a new transaction format, for that path. Its P-256 precompile checks contract signatures, not the sender of an Ethereum transaction.

## Evidence

> `return authante.DefaultSigVerificationGasConsumer(meter, sig, params)`

Source: [Ethermint v0.24.0 Signature Gas Check](https://raw.githubusercontent.com/crypto-org-chain/ethermint/v0.24.0/evmd/ante/ante.go), accessed 2026-11-30.

> Accounts and transactions use ECDSA over secp256k1, as on Ethereum.

Source: [Cronos Network v1.9 Design](https://blog.cronos.com/p/whats-coming-on-cronos-network-v19), accessed 2026-11-30.

> The keyring can create and recover ml_dsa_65 accounts, and the chain can verify their transactions.

Source: [Cronos Network v1.9 Design](https://blog.cronos.com/p/whats-coming-on-cronos-network-v19), accessed 2026-11-30.

> `case *mldsa65.PubKey:`

Source: [Cronos v1.9 SDK Signature Gas Check](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/08c922856f55/x/auth/ante/sigverify.go#L585-L595), accessed 2026-11-30.

> `registry.RegisterImplementations(pk, &mldsa65.PubKey{})`

Source: [Cronos v1.9 SDK Key Codec](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/08c922856f55/crypto/codec/proto.go#L16-L24), accessed 2026-11-30.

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
- [Cronos v1.9 Dependency Pins](https://raw.githubusercontent.com/crypto-org-chain/cronos/905073bf9b1094bce98ca6b204c365f463ba4500/go.mod): Pins the SDK and Ethermint versions used in the v1.9 design.
- [Cronos v1.9 SDK Signature Gas Check](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/08c922856f55/x/auth/ante/sigverify.go): Adds ML-DSA-65 to the existing key check and gas accounting.
- [Cronos v1.9 SDK Key Codec](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/08c922856f55/crypto/codec/proto.go): Registers ML-DSA-65 in the existing public-key field.
- [Cronos v1.9 Ethermint Ante Handler](https://raw.githubusercontent.com/crypto-org-chain/ethermint/0dd0cab76d78/evmd/ante/handler_options.go#L194-L211): Uses the existing fee deduction and signature checks for Cosmos transactions.
- Ed25519 Activation (December 5, 2026): The v1.8 upgrade at height 101,485,000 on October 22, 2026, moved to an SDK fork that accepts Ed25519 account signatures. P-256 was accepted at launch. The roadmap stage, In Development, already covers this.

## Watch List

- [Cronos Releases](https://github.com/crypto-org-chain/cronos/releases): Check release notes for new key types, upgrade heights, and changes to account validation.
- [Cronos Blog](https://blog.cronos.com/feed): Follow the feed for upgrade proposals and mainnet activation notices.
- [Cronos Migration Guides](https://github.com/crypto-org-chain/cronos/tree/main/docs/migrations): Compare new guides for account key types, signature costs, and migration steps.
- [Draft EIP-8141](https://eips.ethereum.org/EIPS/eip-8141): Track changes to validation rules, proposal status, and compatibility with existing accounts.
- [Cronos Account Abstraction Guide](https://docs.cronos.com/for-dapp-developers/dev-tools-and-integrations/account-abstraction-experimental): Check for new wallet deployments and any change to which key can authorize a send.

## Open Questions

- Which public wallets can generate non-secp256k1 Cosmos keys and complete a mainnet CRO bank send? The SDK code establishes verifier support. A confirmed send would establish end-to-end use.
- How will an existing EVM account retire its original ECDSA key if Cronos adopts EIP-8141?
