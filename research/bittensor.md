# Bittensor

## Rated Path

The rated path is a native TAO transfer signed by a Subtensor wallet. An Ethereum-style wallet uses a separate transaction path and key type.

## Approach

The Subtensor runtime accepts Sr25519, Ed25519, ML-DSA-65, Falcon-512, and Falcon-1024 for native wallets. Users choose a scheme and an account mode. A fixed account needs no key registration. A rotating account registers its signing key. A root-controlled switch can pause signing for rotating accounts and for all ML-DSA and Falcon accounts. Ordinary Sr25519 and Ed25519 accounts keep working.

## Why This Level

Level 2 fits because users can choose among schemes the runtime implements. Adding another native verifier needs a runtime upgrade. The strongest case for Level 1 is a separate EVM contract that holds TAO and verifies a custom signature. That does not change native wallet authorization. The reference Falcon-512 benchmark costs about 500,000 gas including transaction overhead. It is a reference EVM result, not a Subtensor withdrawal measurement.

## Evidence

> Bittensor supports five signing schemes: Sr25519, Ed25519, ML-DSA-65, Falcon-512, and Falcon-1024.

Source: [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types), accessed 2026-11-30.

> Use a separate ordinary **ECDSA EVM wallet** for Ethereum transactions.

Source: [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types), accessed 2026-11-30.

## Sources

- [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types): Lists native key types, account modes, and the separate EVM signing path.
- [Subtensor Runtime v488](https://github.com/RaoFoundation/subtensor/releases/tag/v488): Records the runtime changes for the new wallets.
- [Taostats Quantum Wallets](https://taostats.io/docs/concepts/protocol-changes/quantum-wallets): Records mainnet activation and explains the pause control.
- [Bittensor Contract Deployment Guide](https://www.bittensor.com/docs/guides/evm/deploy-a-contract): Shows how EVM contracts can receive native TAO.
- [ZKNox ETHFALCON](https://github.com/ZKNoxHQ/ETHFALCON): Provides a reference EVM benchmark for experimental Falcon verification.

## Watch List

- [Subtensor Releases](https://github.com/RaoFoundation/subtensor/releases): Scan runtime notes for new key types, changes to the pause control, and scheme retirements.
- [Bittensor SDK Releases](https://github.com/RaoFoundation/bittensor/releases): Check wallet creation, signing, and recovery support in each release.
- [Bittensor CLI Releases](https://github.com/RaoFoundation/btcli/releases): Check release notes for key creation, registration, and native transfer support.
- [Taostats Quantum Wallets](https://taostats.io/docs/concepts/protocol-changes/quantum-wallets): Use the storage-query instructions to check the mainnet switch.
- [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types): Compare the supported scheme and account mode tables on each update.

## Open Questions

- Which independent wallet clients support recovery and transfer for each new key type?
