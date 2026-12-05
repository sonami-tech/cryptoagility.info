# Bittensor

## Rated Path

The rated path is a native TAO transfer from a standard fixed Subtensor wallet. A fixed ML-DSA or Falcon wallet can hold and spend TAO without a legacy signer or separate fee payer. Rotating wallets and the EVM signing path are not required.

## Approach

The runtime accepts Sr25519, Ed25519, ML-DSA-65, Falcon-512, and Falcon-1024. A standard post-quantum wallet derives its account ID from a public descriptor and uses the normal signed v4 transaction. A raw signer field carries the proof. The Ed25519-shaped marker in the signature field grants no authority. A runtime upgrade can add another proof encoding, verifier, and weight charge. The root switch can pause all post-quantum and rotating accounts.

## Why This Level

Level 2 applies. The reused rule is that the signed v4 transaction proves control of a fixed descriptor-derived account, then uses that account’s normal nonce and pays fees from its balance. The tagged runtime checks ML-DSA and Falcon proofs under that rule, and fixed account IDs reject legacy signing. A new scheme can use the same account and fee rules.

The strongest case for Level 3 is that the initial wallet upgrade added a new authorization path and optional rotation. The next scheme does not need to recreate either feature. The separate EVM contract path does not establish Level 1 at practical cost.

## Evidence

> Bittensor supports five signing schemes: Sr25519, Ed25519, ML-DSA-65, Falcon-512, and Falcon-1024.

Source: [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types), accessed 2026-11-30.

> Use a separate ordinary **ECDSA EVM wallet** for Ethereum transactions.

Source: [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types), accessed 2026-11-30.

> The permanent account remains the origin for fees, permissions, balances, staking, and other runtime operations.

Source: [Subtensor Quantum-Resistant Wallet Design](https://github.com/RaoFoundation/subtensor/pull/3220), accessed 2026-11-30.

> The marker itself grants no authority.

Source: [Subtensor Quantum-Resistant Wallet Design](https://github.com/RaoFoundation/subtensor/pull/3220), accessed 2026-11-30.

> standard post-quantum account derivation excludes addresses that could also represent an SR/ED public key

Source: [Subtensor Quantum-Resistant Wallet Design](https://github.com/RaoFoundation/subtensor/pull/3220), accessed 2026-11-30.

## Sources

- [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types): Lists native key types, account modes, and the separate EVM signing path.
- [Subtensor Runtime v488](https://github.com/RaoFoundation/subtensor/releases/tag/v488): Records the code release for the new wallets. The mainnet wallet flag switched on later, under runtime 490.
- [Mainnet Block 9484619](https://taostats.io/block/9484619): Identifies the block where the [archival RPC](https://archive.chain.opentensor.ai) records the wallet flag changing to enabled.
- [Taostats Quantum Wallets](https://taostats.io/docs/concepts/protocol-changes/quantum-wallets): Records mainnet activation and explains the pause control.
- [Bittensor Contract Deployment Guide](https://www.bittensor.com/docs/guides/evm/deploy-a-contract): Shows how EVM contracts can receive native TAO.
- [ZKNox ETHFALCON](https://github.com/ZKNoxHQ/ETHFALCON): Provides a reference EVM benchmark for experimental Falcon verification.
- [Subtensor Quantum-Resistant Wallet Design](https://github.com/RaoFoundation/subtensor/pull/3220): Specifies fixed-account signing, fee origin, compatibility, and legacy-key exclusion.
- [Subtensor v488 Transaction Authorization](https://raw.githubusercontent.com/RaoFoundation/subtensor/v488/runtime/src/hashed_extrinsic.rs): Dispatches on proof encoding, verifies the proof, and passes the fixed account to the existing signed transaction rules.
- [Subtensor v488 Account Authorization](https://raw.githubusercontent.com/RaoFoundation/subtensor/v488/runtime/src/hashed_auth.rs): Applies the ordinary nonce and fee extension to fixed post-quantum accounts.
- [Subtensor v488 Falcon Transfer Tests](https://raw.githubusercontent.com/RaoFoundation/subtensor/v488/runtime/src/falcon_tests.rs): Tests native TAO transfers with each fixed and rotating Falcon profile in the same signed v4 framing.
- [Subtensor Runtime v486](https://github.com/RaoFoundation/subtensor/releases/tag/v486): Records a prior use of the versioned runtime upgrade process.
- [Mainnet Fixed-Wallet ML-DSA-65 Transfer](https://bittensor.ai/explorer/extrinsic/9484708-23): Records a TAO transfer with the fee paid by the sender.
- [First ML-DSA-65 Transfer](https://taostats.io/extrinsic/9484708-0023): Extrinsic 9484708-23 on November 11, 2026, carries a fixed ML-DSA-65 proof and sends TAO with `transfer_all`. The same account paid the fee. No earlier post-quantum extrinsic appears from block 9,484,600.

## Watch List

- [Subtensor Releases](https://github.com/RaoFoundation/subtensor/releases): Scan runtime notes for new key types, changes to the pause control, and scheme retirements.
- [Bittensor SDK Releases](https://github.com/RaoFoundation/bittensor/releases): Check wallet creation, signing, and recovery support in each release.
- [Bittensor CLI Releases](https://github.com/RaoFoundation/btcli/releases): Check release notes for key creation, registration, and native transfer support.
- [Taostats Quantum Wallets](https://taostats.io/docs/concepts/protocol-changes/quantum-wallets): Use the storage-query instructions to check the mainnet switch.
- [Bittensor Wallet Crypto Types](https://www.bittensor.com/docs/guides/wallet-crypto-types): Compare the supported scheme and account mode tables on each update.

## Open Questions

- Which independent wallet clients support recovery and transfer for each new key type?
