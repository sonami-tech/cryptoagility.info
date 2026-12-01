# Hedera

## Rated Path

The rated path is a native HAPI transfer in which the account's current key authorizes HBAR debits and can authorize payment of the transaction fee. Account IDs are separate from keys. HAPI accepts Ed25519, secp256k1 ECDSA, key lists, threshold keys, and contract IDs.

## Approach

Hedera adds native key types through a Hiero Improvement Proposal and the normal consensus node release process. HIP-222 shipped ECDSA in v0.21.0 by adding a verifier and choices in the `Key` and `SignaturePair` protobufs. A user can rotate the key in place by signing the update with both keys. The account ID and any EVM address stay fixed. Hedera plans an opt-in HAPI key, with FN-DSA as the first choice and ML-DSA as the fallback.

## Why This Level

Level 2 fits because the current native account key still authorizes both an HBAR debit and fee payment. HIP-222 reused those rules and the standing upgrade process. An ECDSA-only account uses that one key to spend HBAR and pay the fee. An old Ed25519 key has no authority after a native key rotation. The planned post-quantum key uses the same opt-in key model and calls for a larger transaction size limit. The strongest case for Level 1 is a contract key with a custom verifier. That route still needs a native fee payer and has no demonstrated arbitrary verifier at near-native cost.

## Evidence

> Only two protobuf changes are required.

Source: [HIP-222](https://raw.githubusercontent.com/hiero-ledger/hiero-improvement-proposals/main/HIP/hip-222.md), accessed 2026-11-30.

> The accounts the tokens are being debited from are required to sign the transaction

> The transaction fee-paying account is required to sign the transaction

Source: [Transfer Cryptocurrency](https://docs.hedera.com/native/accounts/transfer.md), accessed 2026-11-30.

> Transactions will get bigger (a single FN-DSA signature is 1,280 bytes, compared to 64 bytes for Ed25519), and the maximum transaction size limit will be increased.

Source: [Post-Quantum Cryptography and Blockchain: Where the Industry Stands](https://hedera.com/blog/post-quantum-cryptography-and-blockchain/), accessed 2026-11-30.

> Updating the node software to support ECDSA(secp256k1) keys and signatures wherever their Ed25519 equivalents are currently supported.

Source: [HIP-222: Support ECDSA(secp256k1) keys](https://raw.githubusercontent.com/hiero-ledger/hiero-improvement-proposals/main/HIP/hip-222.md), accessed 2026-11-30.

> Keys are mutable and can be updated once set for an entity.

Source: [Keys and Signatures](https://docs.hedera.com/learn/core-concepts/keys), accessed 2026-11-30.

> If you are updating the keys on the account, the OLD KEY and NEW KEY must sign.

Source: [Update an account](https://docs.hedera.com/native/accounts/update), accessed 2026-11-30.

> Once FIPS 206 (FN-DSA) is finalized, a new post-quantum key type can be added to the Hedera API. Users, contracts, and applications can opt in and rotate keys at their own pace.

Source: [Post-Quantum Cryptography and Blockchain: Where the Industry Stands](https://hedera.com/blog/post-quantum-cryptography-and-blockchain/), accessed 2026-11-30.

> A new post-quantum key type for users is targeted for 2027.

Source: [Post-Quantum Cryptography and Blockchain: Where the Industry Stands](https://hedera.com/blog/post-quantum-cryptography-and-blockchain/), accessed 2026-11-30.

> Tests the {@link FalconTest#failureThreshold()} support of {@link FalconTestExtension}.

Source: [Hiero Consensus Node Pull Request 26936](https://github.com/hiero-ledger/hiero-consensus-node/pull/26936/files), accessed 2026-11-30.

## Sources

- [Transfer Cryptocurrency](https://docs.hedera.com/native/accounts/transfer.md): States the same key requirement for native HBAR debits and fee payment.
- [HIP-222: Support ECDSA(secp256k1) keys](https://raw.githubusercontent.com/hiero-ledger/hiero-improvement-proposals/main/HIP/hip-222.md): Shows that a key type is added through new protobuf fields and a node software update, with council approval and release v0.21.0.
- [Keys and Signatures](https://docs.hedera.com/learn/core-concepts/keys): Lists the supported key types (ECDSA secp256k1, Ed25519, and contract IDs), key lists, threshold keys, and nesting. It also states that keys are mutable.
- [Update an account](https://docs.hedera.com/native/accounts/update): Shows that a key update needs the old and new keys to sign, and that rotation does not change an EVM address derived from a public key.
- [Account Abstraction at the Protocol Level](https://hedera.com/blog/account-abstraction-at-the-protocol-level/): Explains that accounts are separate from keys, that threshold keys can mix keys and contracts, and that a different account can pay the fee.
- [Post-Quantum Cryptography and Blockchain: Where the Industry Stands](https://hedera.com/blog/post-quantum-cryptography-and-blockchain/): States the plan for an opt-in post-quantum user key type, the FN-DSA first choice with ML-DSA as the fallback, and the need to raise the transaction size limit.
- [Hiero HIP pull request 1550](https://github.com/hiero-ledger/hiero-improvement-proposals/pull/1550): Records an external ML-DSA-44 transaction signature draft that was closed without merging. A maintainer comment explains that HIP authors must drive their own proposals.
- [Hiero consensus node pull request 27253](https://github.com/hiero-ledger/hiero-consensus-node/pull/27253): Records the default-off ML-DSA-44 node integration that was closed without merging.
- [Hedera consensus node release notes](https://docs.hedera.com/networks/release-notes/services): Confirms that consensus node 0.21 added ECDSA(secp256k1) keys, and lists later user-facing changes.
- [Hiero Consensus Node Pull Request 26936](https://github.com/hiero-ledger/hiero-consensus-node/pull/26936/files): The release note about Falcon tests refers to an Otter test fixture, not a native user key.
- [Fireblocks EVM ML-DSA verifier README](https://raw.githubusercontent.com/fireblocks-labs/evm-ml-dsa-verifier/main/README.md): Reports 1,226,311 gas for one ML-DSA-44 verification with a prepared key, about 4.11 million gas to publish each prepared key, and no audit.
- [Gas and Fees](https://docs.hedera.com/evm/development/gas-fees): Gives the 21,000-gas intrinsic base cost and the 15 million gas cap per transaction on Hedera.

## Watch List
- [Hiero HIP pull requests](https://github.com/hiero-ledger/hiero-improvement-proposals/pulls): Look for a HIP that adds an FN-DSA or ML-DSA key type to `Key` and `SignaturePair`. Search the open and closed pull requests for "quantum", "FN-DSA", and "ML-DSA".
- [Hiero consensus node releases feed](https://github.com/hiero-ledger/hiero-consensus-node/releases.atom): Look for a release that adds a post-quantum key type or raises the maximum transaction size. Check the Atom feed for new tags.
- [Hedera consensus node release notes](https://docs.hedera.com/networks/release-notes/services): Look for the mainnet update that enables a post-quantum key type for accounts. Check the newest release section and its mainnet date.
- [Keys and Signatures](https://docs.hedera.com/learn/core-concepts/keys.md): Look for a third key type in the key type list. Fetch the Markdown version and compare it to the last check.
- [Hedera blog feed](https://hedera.com/blog/feed/): Look for changes to the post-quantum plan, the chosen scheme, or the target. Check the RSS feed for posts that mention quantum.
- [NIST Post-Quantum Cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography): Look for the FIPS 206 (FN-DSA) draft and final standard, because Hedera ties its user key type to that standard. Check the project news list.

## Open Questions
- No HIP for the planned post-quantum user key exists yet. The scheme choice between FN-DSA and ML-DSA depends on when FIPS 206 is final.
- The Solidity ML-DSA-44 verifier targets the Osaka EVM version, and Hedera documents Prague opcodes. No one has shown that the verifier runs on Hedera, and no one has measured its gas there.
- The 6,144-byte transaction size limit appears only in a reviewer comment on the closed HIP draft. Hedera's own documents do not confirm it in the sources fetched here. The planned key type will need a higher limit.
- The external ML-DSA-44 draft and node integration were closed without merging, and no Hedera-led code for a user key appears in these sources. Check whether a Hedera-led implementation takes up that work.
