# Kite

## Rated Path

The rated path is a Kite transfer from a standard EVM account. The native transaction is authorized by a secp256k1 ECDSA signature. A Passport passkey authorizes an application session, not the native transaction or its fee.

## Approach

Kite’s client uses an EVM signer that recovers the sender from an ECDSA signature. Adding a native scheme would need a protocol change to that rule. The P-256 precompile is a contract verifier. The Kite account abstraction SDK builds smart wallets, not a new native signer.

## Why This Level

Level None applies. There is no public core work or discussion on a new signer for native Kite transfers. The strongest case for a different level is the contract wallet path. Its P-256 precompile only checks one curve, and the Fireblocks Labs benchmark of about 1.23 million gas measures a Solidity ML-DSA-44 check rather than a complete Kite payment at practical cost.

## Evidence

> The GoKite Account Abstraction (AA) SDK enables developers to build smart contract wallets, manage transactions, and implement rule-based agent spending on the Kite AI Layer 1 chain using ERC-4337 Account Abstraction principles.

Source: [Kite Account Abstraction SDK](https://docs.gokite.ai/kite-chain/5-advanced/account-abstraction-sdk.md), accessed 2026-11-30.

> Individual Avalanche L1s and subnets could adopt this enhancement independently through their respective client software updates.

Source: [Avalanche ACP-204](https://docs.avax.network/docs/acps/204-precompile-secp256r1), accessed 2026-11-30.

> The session is signed once with a passkey.

Source: [Kite Mainnet Announcement](https://x.com/GoKiteAI/status/2049522891403006029), accessed 2026-11-30.

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Kite’s libevm Transaction Signer](https://raw.githubusercontent.com/ava-labs/libevm/1bccf4f2ddb2/core/types/transaction_signing.go), accessed 2026-11-30.

## Sources

- [Kite Subnet EVM Dependencies](https://raw.githubusercontent.com/gokite-ai/subnet-evm/master/go.mod): Identifies the libevm version used by Kite’s public client fork.
- [Kite’s libevm Transaction Signer](https://raw.githubusercontent.com/ava-labs/libevm/1bccf4f2ddb2/core/types/transaction_signing.go): Shows the secp256k1 sender recovery rule in the pinned dependency.
- [Kite Mainnet Announcement](https://x.com/GoKiteAI/status/2049522891403006029): Describes EVM settlement, the roadmap, and what a Passport passkey signs.
- [Kite Network Information](https://docs.gokite.ai/kite-chain/1-getting-started/network-information.md): Identifies the Kite mainnet RPC used to check P-256 verification.
- [Avalanche ACP-204](https://docs.avax.network/docs/acps/204-precompile-secp256r1): Defines the P-256 precompile and how Avalanche L1s can adopt it.
- [Go Ethereum P-256 Test Vectors](https://raw.githubusercontent.com/ethereum/go-ethereum/master/core/vm/testdata/precompiles/p256Verify.json): Provides a positive test vector that the Kite mainnet precompile accepts.
- [Kite Account Abstraction SDK](https://docs.gokite.ai/kite-chain/5-advanced/account-abstraction-sdk.md): Describes smart wallets and shows a standard Ethereum wallet signer.
- [Passport Release Notes](https://docs.gokite.ai/changelog/2026/2026-11-17-release.md): Separates Passport's supported networks from Kite Chain.
- [Fireblocks Labs ML-DSA Benchmark](https://raw.githubusercontent.com/fireblocks-labs/evm-ml-dsa-verifier/main/README.md): Reports software verification cost on the EVM, not a full Kite payment.

## Watch List
- [Kite Node Images](https://github.com/gokite-ai/gokite-chain/pkgs/container/gokite-chain): Check image tags and node configuration for transaction rule changes.
- [Kite Subnet EVM](https://github.com/gokite-ai/subnet-evm): Check tags and changes to transaction signers and precompiles.
- [Kite Account Abstraction SDK](https://docs.gokite.ai/kite-chain/5-advanced/account-abstraction-sdk.md): Check for mainnet contract wallets that can replace the owner key rule.
- [Kite Changelog](https://docs.gokite.ai/changelog): Check new releases for changes to wallet signing and agent permissions.

## Open Questions
- Can a user deploy a wallet that holds and spends Kite assets under a custom verifier at practical cost, with no secp256k1 owner fallback?
