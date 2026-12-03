# Ergo

## Rated Path

The rated path is the ErgoTree script that locks a box containing native ERG. A transaction must satisfy each input box's script. It can pay the fee from the same input through the usual fee output, with no separate fee signer.

## Approach

ErgoTree can use a built-in verifier in a box's own spend script. Sigma 6 added built-in methods through the normal miner-voted soft fork. The published SLH-DSA design sketch proposes adding a verifier by the same method. A user could lock an ordinary box with that check as its only spend rule.

## Why This Level

Level 2 fits because the verifier would reuse the rule that each input box's ErgoTree script authorizes the spend and the same inputs fund the fee output. The SLH-DSA devnet spend shows the rule in use without a classical signature. Sigma 6 shows how to activate a built-in method without changing the box or fee model. The soft-fork process takes 65,536 blocks, about 91 days at the target rate, but it does not impose a fixed minimum in calendar time.

The strongest case for Level 1 is the direct script check. The SLH-DSA devnet example used about 15 times the transaction cost units of a basic spend. The built-in check cost is an estimate. Mainnet transfer fees and inclusion under heavy demand remain open.

## Evidence

> In the simplest case, a signature in an Ergo transaction is a Schnorr signature.

Source: [Schnorr Signatures](https://docs.ergoplatform.com/dev/scs/sigma/schnorr/), accessed 2026-11-30.

> This PR adds support for Diffie-Hellman tuple in sigma protocol.

Source: [Sigma Rust PR 315](https://github.com/ergoplatform/sigma-rust/pull/315), accessed 2026-11-30.

> The changes introduced in Sigma 6.0 are activated via a soft-fork.

Source: [Sigma 6](https://docs.ergoplatform.com/dev/protocol/sigma-6/), accessed 2026-11-30.

> a new verification method behind a new ErgoTree version, as 6.0’s methods were added

Source: [SLH-DSA Devnet Spend, Section 4](https://ergoforum.org/t/slh-dsa-verifies-in-ergoscript-today-at-about-200-000-cost-what-would-a-native-post-quantum-method-need-with-the-quantum-day-vault-and-a-rotating-key-receive-address-built-on-a-devnet/5372#p-10911-h-4-interpretation-is-the-cost-and-the-ask-4), accessed 2026-11-30.

> requiring a separate output to a specific address for fees.

Source: [Transaction Fees](https://docs.ergoplatform.com/dev/protocol/tx/min-fee/), accessed 2026-11-30.

> Following a successful vote, the network enters an activation phase that lasts for 32 epochs.

Source: [Ergo Soft Forks](https://docs.ergoplatform.com/mining/gov/soft-fork/), accessed 2026-11-30.

## Sources
- [Schnorr Signatures](https://docs.ergoplatform.com/dev/scs/sigma/schnorr/): Explains the standard discrete logarithm proof.
- [Diffie-Hellman Tuple Proof](https://docs.ergoplatform.com/dev/scs/sigma/diffie/): Explains the separate proof and its uses in spend conditions.
- [Ergo Node API](https://raw.githubusercontent.com/ergoplatform/ergo/master/src/main/resources/api/openapi.yaml): Documents transaction signing with both secret types.
- [Sigma Rust PR 315](https://github.com/ergoplatform/sigma-rust/pull/315): Adds tuple proof generation and verification.
- [Sigma 6](https://docs.ergoplatform.com/dev/protocol/sigma-6/): Describes new methods and the soft-fork activation process.
- [Hash-Based Testnet Spend](https://ergoforum.org/t/post-quantum-readiness-on-ergo-measured-exposure-a-no-fork-hash-based-spend-and-what-it-costs/5369): Reports a one-time hash signature experiment and its cost.
- [SLH-DSA Devnet Spend](https://ergoforum.org/t/slh-dsa-verifies-in-ergoscript-today-at-about-200-000-cost-what-would-a-native-post-quantum-method-need-with-the-quantum-day-vault-and-a-rotating-key-receive-address-built-on-a-devnet/5372): Measures a script spend and models a built-in verifier.
- [Transaction Fees](https://docs.ergoplatform.com/dev/protocol/tx/min-fee/): Describes the fee output in an ordinary transaction.
- [Ergo Soft Forks](https://docs.ergoplatform.com/mining/gov/soft-fork/): Defines the voting and activation periods in blocks.
- [Reference Node Configuration](https://raw.githubusercontent.com/ergoplatform/ergo/v6.0.0/src/main/resources/application.conf): Gives the two-minute target interval and the voting and activation settings used by Sigma 6.

## Watch List
- [Ergo Improvement Proposals](https://github.com/ergoplatform/eips): Check proposed changes for a native post-quantum verifier and its activation rules.
- [Ergo Node Releases](https://github.com/ergoplatform/ergo/releases): Check release notes for Sigma rule changes, voting parameters, and cost limits.
- [Ergo Research Forum](https://ergoforum.org/latest.rss): Look for independent full-spend measurements under mainnet limits.
- [Sigma Rust Releases](https://github.com/ergoplatform/sigma-rust/releases): Look for prover, verifier, and wallet-facing support for new proof types.

## Open Questions
- Can independent developers reproduce a full-strength custom ERG spend at practical cost within mainnet limits?
- Which native verifier design, if any, will enter the soft-fork process?
