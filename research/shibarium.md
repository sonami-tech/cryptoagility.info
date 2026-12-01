# Shibarium

## Rated Path

The rated path is a native transaction from a key-controlled account on Bor. Bor uses secp256k1 ECDSA to identify the sender before it charges gas or executes the transfer.

## Approach

A new native scheme would need a change to Bor’s sender validation rule. Cancun added a P-256 verifier that contracts can call. The Shib paymaster guide describes sponsored ERC-4337 wallet operations, which do not change Bor’s transaction signer.

## Why This Level

None fits. The tagged Bor client still requires a secp256k1 signature for native transactions. The reviewed project sources do not show core developer work on a replacement. The strongest case for Level 3 is a Shib Magazine article about Ethereum’s Kohaku work. It is a scenario about what Shibarium could adopt, not a proposal to change Bor’s spend or fee rules. The contract-only P-256 verifier does not make Shibarium Level 2.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Bor Transaction Signer](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/core/types/transaction_signing.go#L85), accessed 2026-11-30.

> secp256r1 elliptic curve signature verifier gas price

Source: [Bor Protocol Parameters](https://raw.githubusercontent.com/shibaone/bor/v1.3.7-bone/params/protocol_params.go), accessed 2026-11-30.

> This system leverages the ERC-4337 Account Abstraction standard to provide flexible gas fee management across the Shibarium ecosystem.

Source: [Shib Paymaster Guide](https://docs.shib.io/build-tools/shib-paymaster), accessed 2026-11-30.

> `// Sender returns the address derived from the signature (V, R, S) using secp256k1`

Source: [Bor v2.2.9 Transaction Signer](https://raw.githubusercontent.com/shibaone/bor/v2.2.9/core/types/transaction_signing.go#L133-L135), accessed 2026-11-30.

> This feature article is positioned as a scenario assessment

Source: [Shib Magazine on Kohaku](https://magazine.shib.io/shibarium-and-bone-enter-a-new-era-with-kohaku-upgrade/), accessed 2026-11-30.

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
- [Bor v2.2.9 Transaction Signer](https://raw.githubusercontent.com/shibaone/bor/v2.2.9/core/types/transaction_signing.go#L133-L135): Shows the native sender rule in a later tagged Bor release.
- [Shib Magazine on Kohaku](https://magazine.shib.io/shibarium-and-bone-enter-a-new-era-with-kohaku-upgrade/): Discusses possible effects of adopting upstream wallet tools. It does not specify a Shibarium protocol change.

## Watch List

- [Bor Releases](https://github.com/shibaone/bor/releases): Read fork notes and inspect tagged signer code for new transaction signature rules.
- [Shib Paymaster Guide](https://docs.shib.io/build-tools/shib-paymaster): Look for mainnet examples with a passkey signer and the contracts that enforce it.
- [Safe Module Deployments](https://github.com/safe-global/safe-modules-deployments): Check passkey signer deployment files for chain ID 109.
- [Shibarium Network Announcements](https://x.com/ShibariumNet): Look for official fork notices that name a signing scheme or migration.

## Open Questions

- Is there a documented mainnet wallet that holds funds and uses a passkey as its on-chain owner?
