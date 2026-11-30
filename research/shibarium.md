# Shibarium

## Rated Path

The Bor client recovers the sender of an ordinary transaction from a secp256k1 ECDSA signature. This is the native signing rule for transfers from key-controlled accounts.

## Approach

A new native scheme requires a network upgrade that changes how Bor validates transactions. The Cancun fork added a built-in P-256 check for contracts at 3,450 gas. Shibarium's paymaster guide describes how contracts can sponsor smart-account operations.

## Why This Level

The None rule fits one fixed native scheme and no official migration plan. The strongest case for Level 2 is that a contract wallet can use the P-256 verifier to authorize transfers from its own balance. This check runs during contract execution. Bor still uses secp256k1 to verify the sender of the enclosing transaction.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Bor Transaction Signer](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/core/types/transaction_signing.go#L85), accessed 2026-11-30.

> secp256r1 elliptic curve signature verifier gas price

Source: [Bor Protocol Parameters](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/params/protocol_params.go), accessed 2026-11-30.

> This system leverages the ERC-4337 Account Abstraction standard to provide flexible gas fee management across the Shibarium ecosystem.

Source: [Shib Paymaster Guide](https://docs.shib.io/build-tools/shib-paymaster), accessed 2026-11-30.

## Sources

- [Cointelegraph Mainnet Report](https://cointelegraph.com/news/shiba-inu-shibarium-ethereum-l2-blockchain-goes-live-mainnet): The report identifies Shibarium's EVM-compatible mainnet.
- [Shibarium Cancun Announcement](https://x.com/ShibariumNet/status/1863924709823217874): Shibarium confirms the Cancun fork on mainnet.
- [Bor Cancun Release](https://github.com/shibaone/bor/releases/tag/v1.3.7-bone): The release identifies the client version for the Cancun fork.
- [Bor Built-In Contracts](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/core/vm/contracts.go#L87-L104): The Cancun contract map includes the P-256 verifier.
- [Bor Protocol Parameters](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/params/protocol_params.go): The code sets the P-256 verification cost.
- [Bor Transaction Signer](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/core/types/transaction_signing.go#L85): The signer recovers transaction senders from secp256k1 signatures.
- [Shib Paymaster Guide](https://docs.shib.io/build-tools/shib-paymaster): The guide explains ERC-4337 fee sponsorship and gives testnet examples.
- [Safe Deployment Pull Request 1666](https://github.com/safe-global/safe-deployments/pull/1666): The author reports mainnet deployments of core Safe contracts.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo measures the cost of a P-256 check in Solidity.

## Watch List

- [Bor Releases](https://github.com/shibaone/bor/releases): Read fork notes and inspect tagged signer code for new transaction signature rules.
- [Shib Paymaster Guide](https://docs.shib.io/build-tools/shib-paymaster): Look for mainnet examples with a passkey signer and the contracts that enforce it.
- [Safe Module Deployments](https://github.com/safe-global/safe-modules-deployments): Check passkey signer deployment files for chain ID 109.
- [Shibarium Network Announcements](https://x.com/ShibariumNet): Look for official fork notices that name a signing scheme or migration.

## Open Questions

- Is there a documented mainnet wallet that holds funds and uses a passkey as its on-chain owner?
