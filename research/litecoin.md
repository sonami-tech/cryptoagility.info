# Litecoin

## Rated Path

The Litecoin base layer secures LTC in transaction outputs. Standard older outputs use ECDSA. Taproot outputs support Schnorr. Both algorithms use secp256k1. This rating covers base-layer spend rules, not experimental wallets on other layers.

## Approach

Taproot shows how a soft fork can add a signature check while preserving older spend rules. Users opt in by receiving funds in the new output type. A Litecoin Core maintainer pointed to Bitcoin's work as a guide for post-quantum signatures. MWEB switch commitments protect transaction amounts. They leave the base-layer signature rules in place.

## Why This Level

Level 2 applies because Litecoin users can choose between two native signature schemes, and a new native check needs an upgrade. The strongest case for Level 3 is that both schemes depend on the same curve. They still have distinct consensus verification rules, so the shared curve does not make them one scheme.

## Evidence

> return secp256k1_schnorrsig_verify(secp256k1_context_verify, sigbytes.data(), msg.begin(), &pubkey);

Source: [Litecoin Core Schnorr Verification](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp), accessed 2026-11-30.

> return secp256k1_ecdsa_verify(secp256k1_context_verify, &sig, hash.begin(), &pubkey);

Source: [Litecoin Core ECDSA Verification](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp), accessed 2026-11-30.

> We'll be following Bitcoin's lead with this.

Source: [Litecoin Core Maintainer Reply](https://github.com/litecoin-project/litecoin/issues/1009#issuecomment-2712867717), accessed 2026-11-30.

## Sources

- [Litecoin Foundation Taproot Announcement](https://litecoin.com/news/taproot-is-now-available-on-litecoin-via-v0-21-1rc1-release-candidate): Describes Taproot and its signaling method.
- [Look Into Litecoin Activation Report](https://www.lookintolitecoin.com/post/breaking-taproot-activates-on-litecoin): Records mainnet activation of Taproot.
- [Litecoin Core Signature Code](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp): Implements the separate ECDSA and Schnorr checks.
- [Litecoin Improvement Proposals](https://github.com/litecoin-project/lips): Lists published changes to the protocol.
- [Litecoin Core Maintainer Reply](https://github.com/litecoin-project/litecoin/issues/1009#issuecomment-2712867717): Rejects a direct NTRU switch and points to Bitcoin's work.
- [Litecoin Foundation Interview Post](https://x.com/LTCFoundation/status/2126081929237901607): Shares Charlie Lee's suggestion that Litecoin could adopt a future upgrade early, without naming a scheme or activation plan.
- [LIP 3](https://raw.githubusercontent.com/litecoin-project/lips/master/lip-0003.mediawiki): Describes MWEB switch commitments, which protect amounts rather than authorize base-layer spends.

## Watch List

- [Litecoin Improvement Proposals](https://github.com/litecoin-project/lips): Check the repository and pull requests for new signature or migration drafts.
- [Litecoin Core Releases](https://github.com/litecoin-project/litecoin/releases): Look for new spending rules or soft-fork activation parameters.
- [Litecoin Core Issues](https://github.com/litecoin-project/litecoin/issues): Look for a Litecoin-specific design or a proposal to adopt a Bitcoin change.
- [Litecoin Core Pull Requests](https://github.com/litecoin-project/litecoin/pulls): Check for a named scheme, an implementation, or tests for new spend rules.

## Open Questions

- Will Litecoin adopt a Bitcoin proposal as written, adapt it to its own network, or propose a different base-layer scheme?
