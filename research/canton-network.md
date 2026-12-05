# Canton Network

## Rated Path

The rated path is an external party signing a transfer of Canton Coin with its own keys. A participant node forwards the transaction, and confirming nodes check the signature and the transaction. The synchronizer uses the participant’s traffic balance for fees. It does not require a second user to sign the transfer.

## Approach

Canton checks a signature against a typed key registered for the party. A party can register one key with a threshold of one and use its own namespace key. The client’s experimental ML-DSA-65 implementation adds a key type and a verifier to the existing signature fields. A Logical Synchronizer Upgrade is the standing process for enabling a new protocol version.

## Why This Level

Level 2 fits because the new verifier reuses the external party’s registered-key threshold for signing transfers and the participant traffic balance for fees. The Ledger API and verifier code show ML-DSA-65 in the same fields and check as existing schemes. A party set up with only the new scheme would not need a classical user key for submission or namespace control. The strongest case for Level 3 is that the experimental feature still needs a Global Synchronizer rollout and wallet integration. That work does not require a new spend or fee rule in the published design.

## Evidence

> Canton supports the registration of multiple submission signing key pairs along with a threshold.

Source: [Canton: Local and External Parties](https://docs.canton.network/overview/reference/external-party#submission-key-holder), accessed 2026-11-30.

> If you are working through APIs instead, in particular for external parties, the preferred way of exercising a Canton Coin transfer is through the Token Standard APIs which will also use a preapproval where possible.

Source: [Canton: Canton Coin Preapprovals](https://docs.canton.network/appdev/modules/m7-canton-coin-preapprovals#transferring-through-a-preapproval), accessed 2026-11-30.

> Canton has implemented a pluggable approach to cryptography, allowing us to add new signature and asymmetric encryption schemes.

Source: [Digital Asset: Position on Post-Quantum Cryptography](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json), accessed 2026-11-30.

> SIGNING_ALGORITHM_SPEC_ML_DSA_65 = 4;

Source: [Canton Ledger API Signature Schema](https://github.com/digital-asset/canton/blob/v3.7.5/community/ledger-api-proto/src/main/protobuf/com/daml/ledger/api/v2/crypto.proto#L85-L105), accessed 2026-11-30.

> case SigningAlgorithmSpec.MlDsa65 =>

Source: [Canton Signature Verifier](https://github.com/digital-asset/canton/blob/v3.7.5/community/base/src/main/scala/com/digitalasset/canton/crypto/provider/jce/JcePureCrypto.scala#L337-L368), accessed 2026-11-30.

> Traffic accounting is "by participant"; all parties hosted on the same participant share the same traffic balance.

Source: [Synchronizer Traffic](https://docs.canton.network/global-synchronizer/deployment/synchronizer-traffic), accessed 2026-11-30.

> The SV automation transfers traffic control state from the current sequencer to the successor.

Source: [Canton Logical Synchronizer Upgrade Vote](https://docs.canton.network/global-synchronizer/production-operations/logical-synchronizer-upgrade#high-level-overview), accessed 2026-11-30.

## Sources

- [Global Synchronizer and Canton Coin Launch](https://www.canton.network/canton-network-press-releases/the-canton-networks-global-synchronizer-and-canton-coin-go-live): Identifies Canton Coin and the public synchronizer it uses.
- [Supported Cryptographic Schemes](https://docs.canton.network/global-synchronizer/reference/crypto-schemes): Lists supported algorithms and key types by provider.
- [Local and External Parties](https://docs.canton.network/overview/reference/external-party): Defines external keys, signature thresholds, and the confirming node's role.
- [Canton Coin Preapprovals](https://docs.canton.network/appdev/modules/m7-canton-coin-preapprovals): Describes how external parties receive and transfer Canton Coin.
- [Digital Asset Post-Quantum Update](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877): Describes the experimental flag and partner tests.
- [Digital Asset Forum Thread JSON](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json): Provides the same thread with numbered posts and author details.
- [Quanton Funding Proposal](https://github.com/canton-foundation/canton-dev-fund/pull/222): Records the separate proposal for post-quantum verification and its closure.
- [Canton Ledger API Signature Schema](https://github.com/digital-asset/canton/blob/v3.7.5/community/ledger-api-proto/src/main/protobuf/com/daml/ledger/api/v2/crypto.proto): Defines ML-DSA-65 in the existing signature and public key fields.
- [Canton Signature Verifier](https://github.com/digital-asset/canton/blob/v3.7.5/community/base/src/main/scala/com/digitalasset/canton/crypto/provider/jce/JcePureCrypto.scala#L337-L379): Checks different key types through the same verifier entry point.
- [Synchronizer Traffic](https://docs.canton.network/global-synchronizer/deployment/synchronizer-traffic): Explains the participant traffic balance and the traffic charge per byte.
- [Logical Synchronizer Upgrades](https://docs.canton.network/global-synchronizer/production-operations/logical-synchronizer-upgrade): Defines the standing process for activating a new protocol version.
- [Canton Logical Synchronizer Upgrade Vote](https://docs.canton.network/global-synchronizer/production-operations/logical-synchronizer-upgrade#high-level-overview): Shows that participant traffic accounting survives a protocol upgrade.
- [CIP-0062](https://raw.githubusercontent.com/canton-foundation/cips/main/cip-0062/cip-0062.md): Canton 3.3 with secp256k1 keys reached MainNet on June 25, 2025. Whether the Global Synchronizer allows secp256k1 for external parties, and whether a transfer exists, remain unverified. The roadmap stage, In Development, already covers this.

## Watch List

- [Canton Protocol Releases](https://github.com/digital-asset/canton/releases.atom): Check the release feed for new key specifications and production support for ML-DSA.
- [Canton Improvement Proposals](https://github.com/canton-foundation/cips/pulls): Check pull requests for key rotation and migration rules.
- [Splice Releases](https://github.com/canton-network/splice/releases.atom): Check the release feed for wallet and Canton Coin support for new key types.
- [Digital Asset Post-Quantum Thread](https://forum.canton.network/t/da-position-on-post-quantum-cryptography/7877.json): Check new posts for public rollout and partner test results.
- [Supported Cryptographic Schemes](https://docs.canton.network/global-synchronizer/reference/crypto-schemes): Compare signing tables for new schemes and provider limits.

## Open Questions

- Can an external party use ML-DSA submission keys for Canton Coin on the Global Synchronizer without changing its party ID?
- Will wallets and confirming participant nodes support mixed classical and post-quantum thresholds during migration?
- secp256k1 became a protocol key in Canton 3.3 in May 2025. Scan APIs denied access, so no transfer is confirmed. Fees come from a participant traffic balance. Does that meet the own-account fee test?
