# Canton Network

## Rated Path

An external party controls its own keys and signs transfers of Canton Coin. A confirming participant node must still confirm the transaction. This rates user-held submission keys, not the keys of a hosting node or a custodian.

## Approach

Canton verifies signatures against the keys and threshold registered for a party. The protocol supports Ed25519 and ECDSA on P-256, P-384, or secp256k1. A new scheme requires protocol support before users can register keys of that type. Digital Asset's ML-DSA work uses an experimental flag and a separate integration path for wallets and clients.

## Why This Level

Level 2 fits because the protocol recognizes more than one signing scheme and parties can opt in through key registration. Canton's pluggable cryptography is the strongest case for Level 1, but a plug-in point for protocol developers is not permission for a party to install its own verifier. Daml application code does not replace the protocol's external signature check.

## Evidence

> Canton supports the registration of multiple submission signing key pairs along with a threshold.

Source: [Canton: Local and External Parties](https://docs.canton.network/overview/reference/external-party#submission-key-holder), accessed 2026-11-30.

> If you are working through APIs instead, in particular for external parties, the preferred way of exercising a Canton Coin transfer is through the Token Standard APIs which will also use a preapproval where possible.

Source: [Canton: Canton Coin Preapprovals](https://docs.canton.network/appdev/modules/m7-canton-coin-preapprovals#transferring-through-a-preapproval), accessed 2026-11-30.

> Canton has implemented a pluggable approach to cryptography, allowing us to add new signature and asymmetric encryption schemes.

Source: [Digital Asset: Position on Post-Quantum Cryptography](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json), accessed 2026-11-30.

## Sources

- [Global Synchronizer and Canton Coin Launch](https://www.canton.network/canton-network-press-releases/the-canton-networks-global-synchronizer-and-canton-coin-go-live): Identifies Canton Coin and the public synchronizer it uses.
- [Supported Cryptographic Schemes](https://docs.canton.network/global-synchronizer/reference/crypto-schemes): Lists supported algorithms and key types by provider.
- [Local and External Parties](https://docs.canton.network/overview/reference/external-party): Defines external keys, signature thresholds, and the confirming node's role.
- [Canton Coin Preapprovals](https://docs.canton.network/appdev/modules/m7-canton-coin-preapprovals): Describes how external parties receive and transfer Canton Coin.
- [Digital Asset Post-Quantum Update](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877): Describes the experimental flag and partner tests.
- [Digital Asset Forum Thread JSON](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json): Provides the same thread with numbered posts and author details.
- [Quanton Funding Proposal](https://github.com/canton-foundation/canton-dev-fund/pull/222): Records the separate proposal for post-quantum verification and its closure.

## Watch List

- [Canton Protocol Releases](https://github.com/digital-asset/canton/releases.atom): Check the release feed for new key specifications and production support for ML-DSA.
- [Canton Improvement Proposals](https://github.com/canton-foundation/cips/pulls): Check pull requests for key rotation and migration rules.
- [Splice Releases](https://github.com/canton-network/splice/releases.atom): Check the release feed for wallet and Canton Coin support for new key types.
- [Digital Asset Post-Quantum Thread](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json): Check new posts for public rollout and partner test results.
- [Supported Cryptographic Schemes](https://docs.canton.network/global-synchronizer/reference/crypto-schemes): Compare signing tables for new schemes and provider limits.

## Open Questions

- Can an external party use ML-DSA submission keys for Canton Coin on the Global Synchronizer without changing its party ID?
- Will wallets and confirming participant nodes support mixed classical and post-quantum thresholds during migration?
