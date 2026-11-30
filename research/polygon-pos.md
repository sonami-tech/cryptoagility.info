# Polygon PoS

## Rated Path

The rated path is a transfer from a native externally owned account (EOA). The Bor client accepts the transaction only with a valid secp256k1 ECDSA signature from the account key. This is the default path for user funds. Contract wallets, such as ERC-4337 accounts, are optional. An EOA that delegates code under EIP-7702 still depends on its secp256k1 key, because that key signs the delegation and can send transactions.

## Approach

Polygon PoS can add built-in verifiers by hard fork. The Napoli hard fork added a P-256 verifier (PIP-27) for contracts. Bor PR #2516 proposes ML-DSA-65 and SLH-DSA-SHA2-128s verifiers for contracts and calls for a separate activation fork. It does not change native transaction signatures. Contract wallets can implement custom verification in Solidity.

## Why This Level

Level 3 fits the fixed native signing rule and the need for a hard fork. The Bor draft outlines a fork path for adding verifiers, but only to contracts. None is the strongest alternative because the draft is not a migration plan for the rated native account path. P-256 does not make that path Level 2. Contract wallets can deploy a custom verifier without permission, but one published Solidity ML-DSA-44 check costs more than one million gas before wallet overhead. This does not establish Level 1.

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

## Sources

- [Bor Transaction Signing](https://raw.githubusercontent.com/0xPolygon/bor/develop/core/types/transaction_signing.go): Shows how Bor derives the native transaction sender from the secp256k1 signature.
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

## Watch List

- [Bor Releases](https://github.com/0xPolygon/bor/releases): Check each release for a fork that activates post-quantum precompiles (feed: `https://github.com/0xPolygon/bor/releases.atom`).
- [Bor PR #2516](https://github.com/0xPolygon/bor/pull/2516): Check whether it merges, gets final gas prices, or is tied to a named fork.
- [Polygon Improvement Proposals](https://github.com/maticnetwork/Polygon-Improvement-Proposals/tree/main/PIPs): Look for a PIP that specifies ML-DSA or SLH-DSA verifiers, a new transaction type, or a native key migration.
- [Polygon Forum PIP Category](https://forum.polygon.technology/c/polygon-improvement-proposals/80): Check new hard fork PIPs and their included proposals (feed: `https://forum.polygon.technology/c/polygon-improvement-proposals/80.rss`).
- [EIP-8355: Precompiles for ML-DSA Verification](https://eips.ethereum.org/EIPS/eip-8355): Check status, addresses, and gas changes that Bor may follow.
- [Polygon Blog](https://polygon.technology/blog): Look for hard fork announcements and any post-quantum roadmap.

## Open Questions

- The verifier draft leaves the native sender on ECDSA. Does Polygon have a native account migration plan that meets the Level 3 rule? Does contract-only verifier work count toward progress on that path?
- What is the full cost of a matched Polygon PoS transfer from a contract wallet that uses the proposed verifiers?
