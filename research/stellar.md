# Stellar

## Rated Path

The rated path is a contract account that holds native XLM through the Stellar Asset Contract. A debit from its balance requires the contract account's authorization. Another account can sign and submit the transaction envelope without gaining authority over that balance.

## Approach

Classic accounts use Ed25519. Contract accounts define their own authorization and can call host verifiers such as P-256 and ML-DSA. CAP-87 defines ML-DSA-44, ML-DSA-65, and ML-DSA-87 for contracts. Validators adopt new host verification rules by protocol upgrade. Wallets opt in by using a contract account that checks the selected scheme.

## Why This Level

This meets Level 2. The native XLM path supports more than one built-in scheme, and each new host verifier needs a protocol upgrade. The strongest case for a different level is Level 3 if only classic accounts count. They have a fixed signature scheme and a separate migration path. Contract accounts also control native XLM, so that scope is too narrow. Contracts can run custom verifiers, but a guest verification benchmark alone does not establish a practical Level 1 spending path.

## Evidence

> No bridging is required and no intermediary tokens are needed.

Source: [Stellar Asset Contract](https://developers.stellar.org/docs/tokens/stellar-asset-contract), accessed 2026-11-30.

> A contract account can call the verification in `__check_auth` to accept a post-quantum signer.

Source: [Smart Contract Authorization](https://developers.stellar.org/docs/learn/fundamentals/contract-development/authorization), accessed 2026-11-30.

> This proposal deliberately covers contract-level signature verification only.

Source: [CAP-87: ML-DSA Verification](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0087.md), accessed 2026-11-30.

> Network-level transaction signatures remain Ed25519.

Source: [Protocol 30 Upgrade Guide](https://stellar.org/blog/developers/bell-protocol-30-upgrade-guide), accessed 2026-11-30.

## Sources
- [Quantum Preparedness Plan](https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan): Separates contract account and classic signer migration.
- [CAP-87: ML-DSA Verification](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0087.md): Specifies three contract-level verifiers.
- [Protocol 30 Upgrade Guide](https://stellar.org/blog/developers/bell-protocol-30-upgrade-guide): Explains protocol activation and the scope of ML-DSA support.
- [Signatures and Multisig](https://developers.stellar.org/docs/learn/fundamentals/transactions/signatures-multisig): Describes classic account authorization.
- [Smart Contract Authorization](https://developers.stellar.org/docs/learn/fundamentals/contract-development/authorization): Explains authorization for contract accounts.
- [Stellar Asset Contract](https://developers.stellar.org/docs/tokens/stellar-asset-contract): Describes native XLM balances and debit checks.
- [Soroban Guest ML-DSA Benchmark](https://raw.githubusercontent.com/latticework-dev/soroban-ml-dsa/main/BENCHMARK.md): Reports the cost of guest verification under specific test settings.
- [Stellar Core 30 Metering](https://raw.githubusercontent.com/stellar/stellar-core/v30.0.0/src/ledger/NetworkConfig.cpp): Defines initial metering for the built-in verifiers.

## Watch List
- [Stellar Core Proposals](https://github.com/stellar/stellar-protocol/tree/master/core): Check new proposals for classic signer types and additional host verifiers.
- [Stellar Core Releases](https://github.com/stellar/stellar-core/releases): Read release notes for verifier changes, resource limits, and upgrade instructions.
- [Rust Soroban SDK Releases](https://github.com/stellar/rs-soroban-sdk/releases): Check for contract account APIs and signing examples.
- [Quantum Preparedness Plan](https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan): Check for changes to the classic account migration path.

## Open Questions
- What are the resource costs and limits for a complete native XLM spend using a guest verifier and a separate envelope signer?
