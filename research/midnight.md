# Midnight

## Rated Path

The rated path is the unshielded ledger output that holds NIGHT on Midnight. It binds funds to the address derived from the owner’s signature key. DUST pays the fee with its own proof, not with a second NIGHT signature. Shielded outputs and cNIGHT on Cardano have separate spending rules.

## Approach

MIP-0003 added opt-in ECDSA and introduced tagged key and signature fields alongside Schnorr. The ML-DSA-65 draft adds a value to those same fields and a scheme-specific prefix to the existing address hash. It changes serialization tags and verification cost, but not the spend structure or the DUST fee path. Holders can move funds by ordinary transfer while their old key is still sound.

## Why This Level

Level 2 applies. The reused rule is that the ledger matches the address derived from the presented key to the output owner, verifies the matching signature, and charges fees through the existing DUST proof. The ML-DSA-65 draft specifies that rule and rejects signatures from other schemes. The best case for Level 3 is that MIP-0003 introduced the tagged format and the ML-DSA draft requires a hard fork. The draft now changes the scheme encoding, not the spend or fee rules. Ledger 9 documents the normal governance runtime upgrade process.

## Evidence

> This MIP enables ECDSA support while keeping Schnorr the primary signature scheme; it does not mandate ECDSA.

Source: [MIP-0003: ECDSA Support](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/main/mips/mip-0003-ecdsa-support.md), accessed 2026-11-30.

> A transaction that spends from the address carries the verifying key and a signature, and the ledger checks both.

Source: [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx), accessed 2026-11-30.

> The DUST and shielded keys are the same either way.

Source: [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx), accessed 2026-11-30.

> The Council and the Technical Committee approve a runtime upgrade, and the new runtime takes effect at the block that applies the upgrade.

Source: [Ledger 9 Release Notes](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/relnotes/ledger-9.mdx), accessed 2026-11-30.

> The structures listed in MIP-0003 carry the new variants without other changes.

Source: [ML-DSA-65 Draft at Commit 0f21bfb](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/0f21bfb7f82acce54d1623cace6253d45737927e/mips/mip-xxxx-ml-dsa-signature-support/mip-xxxx-ml-dsa-signature-support.md), accessed 2026-11-30.

> Every DUST spend carries a zero-knowledge proof.

Source: [Keys and Addresses](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/concepts/keys-and-addresses.mdx), accessed 2026-11-30.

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
- [ML-DSA-65 Draft at Commit 0f21bfb](https://raw.githubusercontent.com/midnightntwrk/midnight-improvement-proposals/0f21bfb7f82acce54d1623cace6253d45737927e/mips/mip-xxxx-ml-dsa-signature-support/mip-xxxx-ml-dsa-signature-support.md): Specifies reuse of the unshielded spend structures and the existing DUST registration rules.
- [Ledger 9 Release Notes](https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/docs/relnotes/ledger-9.mdx): The upgrade does not turn on the bridge that brings NIGHT to Midnight mainnet. Turning it on is a separate governance action. The [DUST guide](https://docs.midnight.network/guides/manage-dust) says the same. The ECDSA verifier shipped, but no NIGHT spend can exist yet, so the rating is In Development.

## Watch List
- [Midnight Improvement Proposals](https://github.com/midnightntwrk/midnight-improvement-proposals/pulls): Check for changes to scheme tags, migration rules, and test vectors.
- [Midnight Ledger Releases](https://github.com/midnightntwrk/midnight-ledger/releases): Check release notes for new verification rules and activation details.
- [Midnight Wallet SDK Releases](https://github.com/midnightntwrk/midnight-wallet/releases): Check for address creation, signing, and migration support.
- [Ledger Issue 798](https://github.com/midnightntwrk/midnight-ledger/issues/798): Check linked changes for legacy-output migration and recovery rules.

## Open Questions
- Which public mainnet transaction first spends NIGHT from an ECDSA address? The Ledger 9 release and the bridge activation are separate.
- Which production wallets support receiving and spending unshielded NIGHT with each opt-in key type?
- What does a full NIGHT spend with a custom Compact verifier cost under production limits?
