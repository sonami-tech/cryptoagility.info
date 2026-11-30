# Ergo

## Rated Path

The rated path is the ErgoTree condition that locks a box containing native ERG. A spender submits a proof that satisfies that condition. The condition can use either a discrete logarithm proof or a Diffie-Hellman tuple proof.

## Approach

`proveDlog` checks knowledge of one discrete logarithm. `proveDHTuple` checks that two group relations share the same secret. Both are native Sigma proof types. Sigma 6 established a precedent for adding built-in methods by miner-voted soft fork. Users opt in by locking funds to an output that uses the new method.

## Why This Level

This meets Level 2 when distinct native spend proof types count. Both are supported by the protocol, and adding a built-in verifier requires a network rule change. The strongest case for Level 3 counts algorithm families: both native proofs use the same curve and belong to the Schnorr family. Hash-based test spends show how scripts could extend that family without a fork. The measured SLH-DSA devnet example used about 15 times the execution cost of its simple reference spend, and the built-in savings were modeled. That result alone does not establish the practical general path required for Level 1.

## Evidence

> In the simplest case, a signature in an Ergo transaction is a Schnorr signature.

Source: [Schnorr Signatures](https://docs.ergoplatform.com/dev/scs/sigma/schnorr/), accessed 2026-11-30.

> This PR adds support for Diffie-Hellman tuple in sigma protocol.

Source: [Sigma Rust PR 315](https://github.com/ergoplatform/sigma-rust/pull/315), accessed 2026-11-30.

> The changes introduced in Sigma 6.0 are activated via a soft-fork.

Source: [Sigma 6](https://docs.ergoplatform.com/dev/protocol/sigma-6/), accessed 2026-11-30.

## Sources
- [Schnorr Signatures](https://docs.ergoplatform.com/dev/scs/sigma/schnorr/): Explains the standard discrete logarithm proof.
- [Diffie-Hellman Tuple Proof](https://docs.ergoplatform.com/dev/scs/sigma/diffie/): Explains the separate proof and its uses in spend conditions.
- [Ergo Node API](https://raw.githubusercontent.com/ergoplatform/ergo/master/src/main/resources/api/openapi.yaml): Documents transaction signing with both secret types.
- [Sigma Rust PR 315](https://github.com/ergoplatform/sigma-rust/pull/315): Adds tuple proof generation and verification.
- [Sigma 6](https://docs.ergoplatform.com/dev/protocol/sigma-6/): Describes new methods and the soft-fork activation process.
- [Hash-Based Testnet Spend](https://ergoforum.org/t/post-quantum-readiness-on-ergo-measured-exposure-a-no-fork-hash-based-spend-and-what-it-costs/5369): Reports a one-time hash signature experiment and its cost.
- [SLH-DSA Devnet Spend](https://ergoforum.org/t/slh-dsa-verifies-in-ergoscript-today-at-about-200-000-cost-what-would-a-native-post-quantum-method-need-with-the-quantum-day-vault-and-a-rotating-key-receive-address-built-on-a-devnet/5372): Measures a script spend and models a built-in verifier.

## Watch List
- [Ergo Improvement Proposals](https://github.com/ergoplatform/eips): Check proposed changes for a native post-quantum verifier and its activation rules.
- [Ergo Node Releases](https://github.com/ergoplatform/ergo/releases): Check release notes for Sigma rule changes, voting parameters, and cost limits.
- [Ergo Research Forum](https://ergoforum.org/latest.rss): Look for independent full-spend measurements under mainnet limits.
- [Sigma Rust Releases](https://github.com/ergoplatform/sigma-rust/releases): Look for prover, verifier, and wallet-facing support for new proof types.

## Open Questions
- Can independent developers reproduce a full-strength custom ERG spend at practical cost within mainnet limits?
- Which native verifier design, if any, will enter the soft-fork process?
