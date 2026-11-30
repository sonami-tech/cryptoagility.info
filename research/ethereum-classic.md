# Ethereum Classic

## Rated Path

The rated path is an ordinary account spending ETC. Core-Geth recovers the sender of a signed transaction from a secp256k1 ECDSA signature.

## Approach

The Bastion proposal specifies a hard fork with built-in P-256 verification and BLS12-381 operations for contracts. A separate draft specifies a built-in ML-DSA-65 verifier. A patch in a separate Core-Geth fork records a local test of that verifier. Classix outlines a separate hard-fork path for native accounts based on frame transactions and hash-based signatures.

## Why This Level

Level 3 fits because native sender validation uses one fixed scheme and a developer migration path calls for a hard fork. The proposed built-in checks serve contracts and leave ordinary account signatures unchanged. The strongest case for Level 1 is the Classix leanSPHINCS demo. It secures wrapped ETC in a contract without a fork and reports about 293,000 gas for one payment. A separate ECDSA account submits the transaction and pays gas. The demo shows contract custody with one alternative scheme. Level 1 requires practical use of arbitrary schemes on the rated path.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Core-Geth v1.12.23 Transaction Signing](https://raw.githubusercontent.com/etclabscore/core-geth/v1.12.23/core/types/transaction_signing.go), accessed 2026-11-30.

> This is additive: it does not change ECDSA EOAs or legacy transaction validation.

Source: [ML-DSA Proposal Discussion](https://github.com/orgs/ethereumclassic/discussions/556), accessed 2026-11-30.

> The cats hold scETC, wrapped ETC in a ledger contract that only leanSPHINCS keys can move.

Source: [Classix leanSPHINCS Demo](https://classix.dev/skinnycat), accessed 2026-11-30.

> This is the piece ETC needs, because the signature on each transaction is the part of its stack that takes a hard fork to make quantum-safe.

Source: [Classix Reflections on Mumbai](https://classix.dev/reflections-on-mumbai#leansphincs-is-the-future-of-etc-probably), accessed 2026-11-30.

## Sources

- [Ethereum Classic Developer FAQ](https://ethereumclassic.org/faqs/developers/): The FAQ identifies the mainnet and its native asset.
- [Core-Geth v1.12.23 Transaction Signing](https://raw.githubusercontent.com/etclabscore/core-geth/v1.12.23/core/types/transaction_signing.go): The code shows how nodes recover the sender.
- [ECIP-1130](https://ecips.ethereumclassic.org/ECIPs/ecip-1130): The Bastion proposal lists P-256 verification and BLS12-381 operations as contract features.
- [ECIPs Pull Request 557](https://github.com/ethereumclassic/ECIPs/pull/557): The draft specifies a built-in ML-DSA verifier.
- [ML-DSA Proposal Discussion](https://github.com/orgs/ethereumclassic/discussions/556): The author states which transaction rules the proposal leaves unchanged.
- [Core-Geth Prototype Pull Request 5](https://github.com/ethereumclassic/core-geth/pull/5): The patch records verifier implementation and local testing in a separate client fork.
- [Classix leanSPHINCS Demo](https://classix.dev/skinnycat): The demo documents contract custody, the gas payer, and the measured gas cost.
- [Classix Reflections on Mumbai](https://classix.dev/reflections-on-mumbai#leansphincs-is-the-future-of-etc-probably): The client team describes changes that could support hash-based signatures for ordinary accounts.
- [Classix Client Maintenance](https://classix.dev/twelve-more-months-of-etc-clients): The report identifies the maintained Core-Geth repository.

## Watch List

- [ECIP Index](https://ecips.ethereumclassic.org/): Look for a proposal that changes native sender validation.
- [ECIP-1130](https://ecips.ethereumclassic.org/ECIPs/ecip-1130): Check for Bastion activation blocks on Mordor and mainnet.
- [ECIPs Pull Request 557](https://github.com/ethereumclassic/ECIPs/pull/557): Check for an accepted ML-DSA specification and activation rules.
- [Core-Geth Releases](https://github.com/etclabscore/core-geth/releases): Check for supported builds that implement the proposed checks or change sender validation.
- [Classix Quantum Strawmap Notes](https://classix.dev/reflections-on-mumbai#an-etc-quantum-strawmap-is-coming): Follow links to a native account migration design and its proposed ECIPs.

## Open Questions

- Will an ECIP specify how ordinary ETC accounts migrate to a new signature scheme?
- Which maintained clients will implement the proposed verifiers, and which network will activate them first?
