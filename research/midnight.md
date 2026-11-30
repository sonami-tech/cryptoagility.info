# Midnight

## Rated Path

The rated path is the ledger signature that authorizes spending unshielded NIGHT on Midnight. Shielded outputs use a separate proof. DUST pays fees, and bridged cNIGHT has its own spending rules.

## Approach

Unshielded addresses identify a signature scheme. MIP-0003 adds secp256k1 ECDSA alongside the default Schnorr scheme through a network upgrade. Users opt in by choosing the address type. The ML-DSA-65 draft uses the same scheme tag design and proposes moving funds to a new address with a transfer authorized by the old key.

## Why This Level

This meets Level 2. The ledger accepts two unshielded signature schemes, and a network upgrade is required to add a native scheme. The strongest case for Level 1 is a Compact contract that uses its own signature check to control funds. The Passport benchmark measures specific proving work. It does not establish that users can deploy arbitrary full-strength verifiers and spend NIGHT at practical cost.

## Evidence

> This MIP enables ECDSA support while keeping Schnorr the primary signature scheme; it does not mandate ECDSA.

Source: [MIP-0003: ECDSA Support](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/main/mips/mip-0003-ecdsa-support.md), accessed 2026-11-30.

> A transaction that spends from the address carries the verifying key and a signature, and the ledger checks both.

Source: [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx), accessed 2026-11-30.

> The DUST and shielded keys are the same either way.

Source: [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx), accessed 2026-11-30.

> The Council and the Technical Committee approve a runtime upgrade, and the new runtime takes effect at the block that applies the upgrade.

Source: [Ledger 9 Release Notes](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/relnotes/ledger-9.mdx), accessed 2026-11-30.

## Sources
- [MIP-0003: ECDSA Support](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/main/mips/mip-0003-ecdsa-support.md): Specifies opt-in ECDSA for unshielded spends.
- [Ledger PR 498](https://github.com/midnightntwrk/midnight-ledger/pull/498): Implements ECDSA for unshielded token spends.
- [Ledger 9 Release Notes](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/relnotes/ledger-9.mdx): Explains runtime upgrades and separates ledger changes from bridge activation.
- [Wallet SDK 2.0.0 Release Notes](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/relnotes/wallet/wallet-sdk-2-0-0.mdx): Distinguishes wallet support from the NIGHT bridge rollout.
- [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx): Explains address types and separates unshielded, shielded, and DUST keys.
- [Ledger Issue 798](https://github.com/midnightntwrk/midnight-ledger/issues/798): Tracks post-quantum spending and migration from legacy outputs.
- [MPS-0051: Post-Quantum Spending Authorization](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/main/mps/mps-0051-post-quantum-spending-authorization.md): Compares candidate spending schemes.
- [ML-DSA-65 Draft](https://github.com/midnightntwrk/midnight-improvement-proposals/pull/431): Specifies tagged addresses and spend signatures, migration transfers, and test vectors.
- [Migration Plan Draft](https://github.com/midnightntwrk/midnight-improvement-proposals/pull/448): Proposes an order for signature and proof changes.
- [Compact Limits](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/how-midnight-works/compact-limits.mdx): Describes constraints on circuits.
- [Passport Proving Benchmark](https://github.com/midnightntwrk/passport/tree/main/experiments/acc-profile): Measures specific signature and withdrawal proving workloads.

## Watch List
- [Midnight Improvement Proposals](https://github.com/midnightntwrk/midnight-improvement-proposals/pulls): Check for changes to scheme tags, migration rules, and test vectors.
- [Midnight Ledger Releases](https://github.com/midnightntwrk/midnight-ledger/releases): Check release notes for new verification rules and activation details.
- [Midnight Wallet SDK Releases](https://github.com/midnightntwrk/midnight-wallet/releases): Check for address creation, signing, and migration support.
- [Ledger Issue 798](https://github.com/midnightntwrk/midnight-ledger/issues/798): Check linked changes for legacy-output migration and recovery rules.

## Open Questions
- Which production wallets support receiving and spending unshielded NIGHT with each opt-in key type?
- What does a full NIGHT spend with a custom Compact verifier cost under production limits?
