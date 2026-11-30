# Dogecoin

## Rated Path

Dogecoin Core verifies ordinary base-layer spends with ECDSA over secp256k1. These checks control the funds. Publishing another signature as transaction data does not let that signature authorize a spend.

## Approach

The Foundation draft separates publication from enforcement. Its first phase publishes commitments and can carry full signatures for Falcon-512, Dilithium2, and Raccoon-G-44. Client tools can check the signatures, but block validation does not use them to authorize spending. The second phase would add a Script check by soft fork.

## Why This Level

Level 3 applies because the rated path has one fixed scheme and the draft lays out a fork-based migration path. Dogecoin proposes a soft fork, not a hard fork. The strongest case for No Crypto Agility is that the draft leaves the actual spending rule to a later proposal. It still provides a clear migration design. The client checks and mainnet examples do not establish a choice of native spend schemes for Level 2.

## Evidence

> return secp256k1_ecdsa_verify(secp256k1_context_verify, &sig, hash.begin(), &pubkey);

Source: [Dogecoin Core Signature Verification](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/pubkey.cpp), accessed 2026-11-30.

> Phase 1 commitments provide publication and detectability, not script-level PQ enforcement.

Source: [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki), accessed 2026-11-30.

> This proposal reserves a follow-up soft-fork design track to migrate from OP_RETURN signaling to native script validation semantics using a reserved opcode approach.

Source: [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki), accessed 2026-11-30.

## Sources

- [Dogecoin Core Signature Verification](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/pubkey.cpp): Implements the ECDSA check on secp256k1.
- [Dogecoin Core Releases](https://github.com/dogecoin/dogecoin/releases/latest): Provides release notes for the consensus client.
- [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/0.1.5-dev/doc/spec/bip-post-quantum-signature-commitments.mediawiki): Defines the two phases and records transaction examples.
- [Foundation Signature Commitments Draft, Pinned Revision](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki): Fixes the draft text cited above to the carrier-support merge.
- [Libdogecoin Signature Tooling](https://github.com/dogecoinfoundation/libdogecoin/pull/288): Records the merge of experimental signing tools and the draft.
- [Libdogecoin Carrier Support](https://github.com/dogecoinfoundation/libdogecoin/pull/294): Records client verification of signatures published as mainnet data.

## Watch List

- [Dogecoin Core Releases](https://github.com/dogecoin/dogecoin/releases): Look for a native spend verifier and activation parameters.
- [Dogecoin Core Pull Requests](https://github.com/dogecoin/dogecoin/pulls): Look for a successor proposal or implementation of the second phase.
- [Libdogecoin Draft Specifications](https://github.com/dogecoinfoundation/libdogecoin/tree/0.1.5-dev/doc/spec): Look for an opcode assignment, failure rules, and limits for new signatures.
- [Libdogecoin Releases](https://github.com/dogecoinfoundation/libdogecoin/releases): Check which scheme tools and verification tests are packaged.

## Open Questions

- Which algorithms, Script rules, and activation process will the second phase specify?
- Can the native spending path be demonstrated with a consensus test, rather than only a client-side signature check?
