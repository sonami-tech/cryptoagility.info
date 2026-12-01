# Dogecoin

## Rated Path

The rated path is a base-layer DOGE output secured by a signature check in Script. Dogecoin Core checks secp256k1 ECDSA. A signature published as transaction data does not authorize a spend.

## Approach

The Dogecoin Foundation draft first publishes commitments and signatures for client tools to check. Its second phase would add a consensus Script check by soft fork. The draft leaves the exact opcode, evaluation rules, and activation to a follow-up.

## Why This Level

Level 3 applies. The first rule that needs a new design is Script’s spend authorization. The Foundation draft calls for a reserved opcode with new validation rules. The live signature opcode calls the secp256k1 verifier and cannot select a different scheme. The strongest case for None is that the enforcement proposal is not yet specified, but the Foundation draft explicitly calls for native spend enforcement.

## Evidence

> return secp256k1_ecdsa_verify(secp256k1_context_verify, &sig, hash.begin(), &pubkey);

Source: [Dogecoin Core Signature Verification](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/pubkey.cpp), accessed 2026-11-30.

> Phase 1 commitments provide publication and detectability, not script-level PQ enforcement.

Source: [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki), accessed 2026-11-30.

> This proposal reserves a follow-up soft-fork design track to migrate from OP_RETURN signaling to native script validation semantics using a reserved opcode approach.

Source: [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki), accessed 2026-11-30.

> return pubkey.Verify(sighash, vchSig);

Source: [Dogecoin Core Script Interpreter](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/script/interpreter.cpp), accessed 2026-11-30.

## Sources

- [Dogecoin Core Signature Verification](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/pubkey.cpp): Implements the ECDSA check on secp256k1.
- [Dogecoin Core Releases](https://github.com/dogecoin/dogecoin/releases/latest): Provides release notes for the consensus client.
- [Foundation Signature Commitments Draft](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/0.1.5-dev/doc/spec/bip-post-quantum-signature-commitments.mediawiki): Defines the two phases and records transaction examples.
- [Foundation Signature Commitments Draft, Pinned Revision](https://raw.githubusercontent.com/dogecoinfoundation/libdogecoin/ed374d27a3b597515de26e4df594b8000559dd2b/doc/spec/bip-post-quantum-signature-commitments.mediawiki): Fixes the draft text cited above to the carrier-support merge.
- [Libdogecoin Signature Tooling](https://github.com/dogecoinfoundation/libdogecoin/pull/288): Records the merge of experimental signing tools and the draft.
- [Libdogecoin Carrier Support](https://github.com/dogecoinfoundation/libdogecoin/pull/294): Records client verification of signatures published as mainnet data.
- [Dogecoin Core Script Interpreter](https://raw.githubusercontent.com/dogecoin/dogecoin/v1.14.9/src/script/interpreter.cpp): Connects the live spending opcode to the fixed public-key verifier.

## Watch List

- [Dogecoin Core Releases](https://github.com/dogecoin/dogecoin/releases): Look for a native spend verifier and activation parameters.
- [Dogecoin Core Pull Requests](https://github.com/dogecoin/dogecoin/pulls): Look for a successor proposal or implementation of the second phase.
- [Libdogecoin Draft Specifications](https://github.com/dogecoinfoundation/libdogecoin/tree/0.1.5-dev/doc/spec): Look for an opcode assignment, failure rules, and limits for new signatures.
- [Libdogecoin Releases](https://github.com/dogecoinfoundation/libdogecoin/releases): Check which scheme tools and verification tests are packaged.

## Open Questions

- Which algorithms, Script rules, and activation process will the second phase specify?
- Can the native spending path be demonstrated with a consensus test, rather than only a client-side signature check?
