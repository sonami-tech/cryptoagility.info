# Mantle

## Rated Path

The rated path is an ordinary account spending MNT. Native transaction validation uses secp256k1 ECDSA to authenticate its sender. A smart wallet can apply separate rules to funds it holds.

## Approach

The Everest upgrade added a built-in P-256 verifier for contracts. The Limb changelog specifies a charge of 6,900 gas for that check. ERC-4337 tools provide smart wallets at the application layer. Mantle's roadmap calls for account abstraction at the protocol layer and discusses EIP-8130 and EIP-8141 as designs for native validation.

## Why This Level

Level 3 fits because the ordinary sender has one fixed scheme and Mantle's roadmap identifies a protocol upgrade path. P-256 passkeys are the strongest case for Level 2. They authenticate actions inside a smart wallet, while native sender validation still uses secp256k1. The contract verifier and ERC-4337 tooling are separate from the roadmap's native validation rules.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Mantle OP Geth Transaction Signing](https://raw.githubusercontent.com/mantle-xyz/op-geth/main/core/types/transaction_signing.go), accessed 2026-11-30.

> The precompiled contract supports the secp256r1 elliptic curve.

Source: [Limb Changelog](https://docs.mantle.xyz/network/for-node-operators/network-updates/changelogs/mantle-v2-v1.4.2-limb-upgrade), accessed 2026-11-30.

> implement Native AA capabilities at the Mantle protocol layer

Source: [Mantle Network Roadmap](https://docs.mantle.xyz/network/system-information/roadmap.md), accessed 2026-11-30.

## Sources

- [Mantle Quick Access](https://docs.mantle.xyz/network/for-developers/quick-access): The network guide identifies MNT as the native currency.
- [Everest Upgrade Notice](https://docs.mantle.xyz/network/introduction/updated-notices/mantle-network-mainnet-v2-everest-upgrade): The notice lists RIP-7212 as an Everest change.
- [Mantle OP Geth Transaction Signing](https://raw.githubusercontent.com/mantle-xyz/op-geth/main/core/types/transaction_signing.go): The client code shows how nodes recover the sender of a signed transaction.
- [Mantle OP Geth Pull Request 104](https://github.com/mantle-xyz/op-geth/pull/104/files): The patch shows how the client schedules Everest for mainnet.
- [Limb Changelog](https://docs.mantle.xyz/network/for-node-operators/network-updates/changelogs/mantle-v2-v1.4.2-limb-upgrade): The changelog gives the revised P-256 gas charge.
- [Mantle Network Roadmap](https://docs.mantle.xyz/network/system-information/roadmap): The roadmap calls for protocol-level account abstraction.
- [Mantle Account Abstraction Tooling](https://docs.mantle.xyz/network/for-developers/resources-and-tooling/account-abstraction): The guide describes ERC-4337 tools for contract wallets.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports a Solidity gas benchmark for comparison with the built-in check.
- [EIP-8130](https://eips.ethereum.org/EIPS/eip-8130): The draft describes a new transaction type and rules for using authenticators in native validation.

## Watch List

- [Mantle Network Roadmap](https://docs.mantle.xyz/network/system-information/roadmap): Look for the chosen native account design and migration rules for ordinary accounts.
- [Mantle Network Changelogs](https://docs.mantle.xyz/network/for-node-operators/network-updates/changelogs): Check for activation of a native account transaction type on testnet or mainnet.
- [Mantle Reth Releases](https://github.com/mantle-xyz/reth/releases): Look for client code that adds sender or fee-payer validation rules.
- [EIP-8130](https://eips.ethereum.org/EIPS/eip-8130): Track which authenticators the proposal allows for native transactions.

## Open Questions

- Which authenticators will Mantle accept for native validation, and can users add their own without a fork or approval?
