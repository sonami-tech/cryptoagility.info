# Stellar

## Rated Path

The rated path is a classic account spending its own XLM and paying its own fee. The account authorizes the transaction envelope with its weighted signers. A Soroban account can hold XLM and require ML-DSA for a debit, but its contract signature cannot authorize the envelope or the fee.

## Approach

The Stellar Development Foundation plans to add a classic signer type through a validator-approved upgrade. A user would add the signer with `SetOptions`, give it enough weight to authorize a spend, and set the Ed25519 master key weight to zero. Classic transactions charge fees to the source account by default. A fee-bump transaction uses the same weighted signature checker for a separate fee payer.

## Why This Level

Level 2 applies to the classic path. The foundation’s plan reuses the account’s signer-weight rule for transaction authorization without changing who pays the fee. Stellar Core already checks signers by type and excludes a master key with zero weight. CAP-40 added a signer type to this checker through a normal upgrade. CAP-87 is not the reason for Level 2 because its verifier is for contracts only. Level 3 is the strongest alternative if the final classic signer spec changes more than the verifier, key encoding, or signature size limit. The current envelope signature field is limited to 64 bytes.

## Evidence

> No bridging is required and no intermediary tokens are needed.

Source: [Stellar Asset Contract](https://developers.stellar.org/docs/tokens/stellar-asset-contract), accessed 2026-11-30.

> A contract account can call the verification in `__check_auth` to accept a post-quantum signer.

Source: [Smart Contract Authorization](https://developers.stellar.org/docs/learn/fundamentals/contract-development/authorization), accessed 2026-11-30.

> This proposal deliberately covers contract-level signature verification only.

Source: [CAP-87: ML-DSA Verification](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0087.md), accessed 2026-11-30.

> Network-level transaction signatures remain Ed25519.

Source: [Protocol 30 Upgrade Guide](https://stellar.org/blog/developers/bell-protocol-30-upgrade-guide), accessed 2026-11-30.

> No new account type, no address change, no balance migration.

Source: [Quantum Preparedness Plan](https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan), accessed 2026-11-30.

> This proposal makes no structural changes to transaction envelopes

Source: [CAP-40: Ed25519 Signed Payload Signers](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0040.md), accessed 2026-11-30.

> return getSourceID();

Source: [Stellar Core 30 Transaction Fee Source](https://github.com/stellar/stellar-core/blob/v30.0.0/src/transactions/TransactionFrame.cpp#L211-L215), accessed 2026-11-30.

> typedef opaque Signature<64>;

Source: [Stellar XDR Signature Encoding](https://raw.githubusercontent.com/stellar/stellar-xdr/579a90b2654e3811e8b672e128a5e094c7325b27/Stellar-types.x), accessed 2026-11-30.

## Sources

- [CAP-40: Ed25519 Signed Payload Signers](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0040.md): Shows a prior addition of a signer type to the classic checker, not a new signature algorithm.
- [Stellar Core 30 Classic Transaction Rules](https://github.com/stellar/stellar-core/blob/v30.0.0/src/transactions/TransactionFrame.cpp): Shows source-account fees and how the master key enters the signer list only when its weight is not zero.
- [Stellar Core 30 Signature Checker](https://github.com/stellar/stellar-core/blob/v30.0.0/src/transactions/SignatureChecker.cpp): Groups signatures by signer type and checks that valid signers meet the required weight.
- [Stellar Core 30 Fee-Bump Rules](https://github.com/stellar/stellar-core/blob/v30.0.0/src/transactions/FeeBumpTransactionFrame.cpp): Shows that a separate fee payer uses the same weighted signature checker.
- [Stellar XDR Signature Encoding](https://raw.githubusercontent.com/stellar/stellar-xdr/579a90b2654e3811e8b672e128a5e094c7325b27/Stellar-types.x): Gives the current envelope signature size limit.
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

- Will the classic signer proposal keep the same envelope and fee rules apart from signature encoding and limits?
- What are the resource costs and limits for a complete native XLM spend using a guest verifier and a separate envelope signer?
