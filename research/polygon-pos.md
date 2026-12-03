# Polygon PoS

## Rated Path

The rated path is a native POL transfer from an externally owned account. Bor uses secp256k1 ECDSA to recover the sender. EIP-7702 lets an account delegate to code, but the original key can still spend.

## Approach

Napoli activated the P-256 precompile for contracts. Bor PR #2516 proposes ML-DSA-65 and SLH-DSA-SHA2-128s precompiles without changing native signing. Polygon has discussed native account abstraction designs, but the proposed network upgrade in that discussion was for batching and fee sponsorship, not replacing the sender key.

## Why This Level

None applies. No public Polygon plan or core work was found to let a user spend POL natively with a different scheme alone. The first rule that would need a new design is Bor’s ECDSA-only sender check. The strongest case for Level 3 is Polygon’s discussion of RIP-7560 and the Bor draft verifiers. The Polygon proposal under discussion kept the EOA path, and the draft verifiers are for contracts. Neither gives a Polygon migration path to a new native signer.

## Evidence

> Two post-quantum signature verify precompiles, **not activated in any fork**:

Source: [Bor PR #2516: ML-DSA-65 and SLH-DSA-SHA2-128s Verify Precompiles](https://github.com/0xPolygon/bor/pull/2516), accessed 2026-11-30.

> Activation in a dedicated hard fork release.

Source: [Bor PR #2516: ML-DSA-65 and SLH-DSA-SHA2-128s Verify Precompiles](https://github.com/0xPolygon/bor/pull/2516), accessed 2026-11-30.

> With the Napoli Hard Fork in the Polygon PoS Chain, RIP-7212 (also PIP-27) is active on the mainnet.

Source: [PIP-27: Precompiled for secp256r1 Curve Support](https://forum.polygon.technology/t/pip-27-precompiled-for-secp256r1-curve-support/13049), accessed 2026-11-30.

> Let `authority = ecrecover(msg, y_parity, r, s)`.

Source: [EIP-7702: Set Code for EOAs](https://eips.ethereum.org/EIPS/eip-7702), accessed 2026-11-30.

> One verification costs 1,226,311 gas.

Source: [Fireblocks EVM ML-DSA Verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier), accessed 2026-11-30.

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Bor v2.11.2 Transaction Signing](https://raw.githubusercontent.com/0xPolygon/bor/v2.11.2/core/types/transaction_signing.go), accessed 2026-11-30.

> But like I mentioned, the first step is about enhancing EOA functionality only.

Source: [Polygon Account Abstraction Proposals Comparison](https://forum.polygon.technology/t/account-abstraction-proposals-comparison/13595/5), accessed 2026-11-30.

## Sources

- [Bor v2.11.2 Transaction Signing](https://raw.githubusercontent.com/0xPolygon/bor/v2.11.2/core/types/transaction_signing.go): Shows how Bor derives the native transaction sender from the secp256k1 signature.
- [PIP-27: Precompiled for secp256r1 Curve Support](https://forum.polygon.technology/t/pip-27-precompiled-for-secp256r1-curve-support/13049): Specifies the P-256 verifier for contracts and records its mainnet activation in Napoli.
- [PIP-33: Napoli Hardfork](https://github.com/maticnetwork/Polygon-Improvement-Proposals/blob/main/PIPs/PIP-33.md): Lists PIP-27 in the Napoli fork and gives the activation blocks.
- [Erigon v2.58.2 Release](https://forum.polygon.technology/t/erigon-v2-58-2-release/13640): Records the Napoli mainnet schedule and block number.
- [Bhilai Hardfork Announcement](https://polygon.technology/blog/first-milestone-to-gigagas-1000-tps-with-bhilai-hardfork): States that Bhilai brought Pectra EIPs, including EIP-7702, to Polygon PoS.
- [PIP-61: Pectra EIPs](https://forum.polygon.technology/t/pip-61-pectra-eips/20783): Lists EIP-7702 among the Pectra EIPs adopted by Polygon PoS and states that the change needs a hard fork.
- [PIP-63: Bhilai Hardfork](https://forum.polygon.technology/t/pip-63-bhilai-hardfork/20872): Lists PIP-61 in the Bhilai fork and gives the activation blocks.
- [EIP-7702: Set Code for EOAs](https://eips.ethereum.org/EIPS/eip-7702): Shows that delegation and set-code transactions are authorized by secp256k1 signatures.
- [Polygon ERC-4337 Documentation](https://docs.polygon.technology/pos/concepts/transactions/eip-4337): Describes contract accounts that validate their own signatures on Polygon PoS.
- [Bor PR #2516: ML-DSA-65 and SLH-DSA-SHA2-128s Verify Precompiles](https://github.com/0xPolygon/bor/pull/2516): Records the draft verifier code, tests, provisional gas, and the steps left before activation.
- [Bor PR #2515: Go 1.27.3 Bump](https://github.com/0xPolygon/bor/pull/2515): The draft verifiers depend on this toolchain change.
- [Bor PR #2546: Salvador Hardfork](https://github.com/0xPolygon/bor/pull/2546): Records the scope of the Salvador fork and does not list the draft verifiers.
- [EIP-8355: Precompiles for ML-DSA Verification](https://eips.ethereum.org/EIPS/eip-8355): The Ethereum draft whose input layout the Bor ML-DSA draft follows, at different addresses.
- [Fireblocks EVM ML-DSA Verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier): Measures the gas cost of an unaudited Solidity ML-DSA-44 verifier.
- [Polygon Account Abstraction Proposals Comparison](https://forum.polygon.technology/t/account-abstraction-proposals-comparison/13595/5): Distinguishes the EOA upgrade under discussion from possible future native account abstraction.
- [Polygon Post-Quantum Verifier Tests](https://x.com/0xPolygon/status/2128574481497034859): Reports devnet checks that smart contracts can call.

## Watch List

- [Bor Releases](https://github.com/0xPolygon/bor/releases): Check each release for a fork that activates post-quantum precompiles (feed: `https://github.com/0xPolygon/bor/releases.atom`).
- [Bor PR #2516](https://github.com/0xPolygon/bor/pull/2516): Check whether it merges, gets final gas prices, or is tied to a named fork.
- [Polygon Improvement Proposals](https://github.com/maticnetwork/Polygon-Improvement-Proposals/tree/main/PIPs): Look for a PIP that specifies ML-DSA or SLH-DSA verifiers, a new transaction type, or a native key migration.
- [Polygon Forum PIP Category](https://forum.polygon.technology/c/polygon-improvement-proposals/80): Check new hard fork PIPs and their included proposals (feed: `https://forum.polygon.technology/c/polygon-improvement-proposals/80.rss`).
- [EIP-8355: Precompiles for ML-DSA Verification](https://eips.ethereum.org/EIPS/eip-8355): Check status, addresses, and gas changes that Bor may follow.
- [Polygon Blog](https://polygon.technology/blog): Look for hard fork announcements and any post-quantum roadmap.

## Open Questions

- Will Polygon publish or adopt a rule that lets users spend POL without an ECDSA sender?
- What is the full cost of a matched Polygon PoS transfer from a contract wallet that uses the proposed verifiers?
