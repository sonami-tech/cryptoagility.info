# Hedera

## Rated Path
The rated path is the native account key that signs transactions on an HBAR account. A Hedera key can be an Ed25519 key, a secp256k1 ECDSA key, a key list, a threshold key, or a smart contract ID, and structures can nest. Account IDs are not derived from keys, so the key on an account can be replaced in place. This path is rated because it is the protocol route for spending HBAR from an account and authorizing fee payment. Contract-controlled custody is covered as the alternative path.

## Approach
Hedera adds a key type through a Hiero Improvement Proposal (HIP) and a consensus node software release. HIP-222 added secp256k1 ECDSA beside Ed25519 by extending the `Key` and `SignaturePair` protobufs, and it needed council approval. After a release adds a key type, users opt in with an account update that both the old key and the new key sign. The account keeps its ID. An EVM address that was derived from an original ECDSA key stays bound to that key and does not change on rotation. Hedera has stated a plan to add a post-quantum user key type to the Hedera API (HAPI), with FN-DSA as the first choice and ML-DSA as the fallback.

## Why This Level
Hedera meets the Level 2 rule. The protocol supports two signature schemes for accounts, and HIP-222 shows that a new scheme arrives through a node software upgrade that the governing council approves. Users then opt in by rotating their account key without moving funds.

The strongest case for Level 1 is contract custody. A key can be a smart contract ID, so a contract with a custom verifier can control HBAR. A published Solidity ML-DSA-44 verifier uses 1,226,311 gas for verification. This is about 58 times the 21,000-gas intrinsic cost of a basic EVM transaction and fits within the 15 million gas cap per transaction. This path does not meet Level 1. Every transaction still needs a payer account with a native classical key, and the verifier has had no audit. The verifier also targets a newer EVM version than the Prague opcode set that Hedera documents.

## Evidence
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

## Sources
- [HIP-222: Support ECDSA(secp256k1) keys](https://raw.githubusercontent.com/hiero-ledger/hiero-improvement-proposals/main/HIP/hip-222.md): Shows that a key type is added through new protobuf fields and a node software update, with council approval and release v0.21.0.
- [Keys and Signatures](https://docs.hedera.com/learn/core-concepts/keys): Lists the supported key types (ECDSA secp256k1, Ed25519, and contract IDs), key lists, threshold keys, and nesting. It also states that keys are mutable.
- [Update an account](https://docs.hedera.com/native/accounts/update): Shows that a key update needs the old and new keys to sign, and that rotation does not change an EVM address derived from a public key.
- [Account Abstraction at the Protocol Level](https://hedera.com/blog/account-abstraction-at-the-protocol-level/): Explains that accounts are separate from keys, that threshold keys can mix keys and contracts, and that a different account can pay the fee.
- [Post-Quantum Cryptography and Blockchain: Where the Industry Stands](https://hedera.com/blog/post-quantum-cryptography-and-blockchain/): States the plan for an opt-in post-quantum user key type, the FN-DSA first choice with ML-DSA as the fallback, and the need to raise the transaction size limit.
- [Hiero HIP pull request 1550](https://github.com/hiero-ledger/hiero-improvement-proposals/pull/1550): Records an external ML-DSA-44 transaction signature draft that was closed without merging. A maintainer comment explains that HIP authors must drive their own proposals.
- [Hiero consensus node pull request 27253](https://github.com/hiero-ledger/hiero-consensus-node/pull/27253): Records the default-off ML-DSA-44 node integration that was closed without merging.
- [Hedera consensus node release notes](https://docs.hedera.com/networks/release-notes/services): Confirms that consensus node 0.21 added ECDSA(secp256k1) keys, and lists later user-facing changes.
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
- The consensus node v0.79 release notes mention "Falcon tests". These sources do not show whether this refers to FN-DSA event signing or to a test framework with that name.
- The external ML-DSA-44 draft and node integration were closed without merging, and no Hedera-led code for a user key appears in these sources. Check whether a Hedera-led implementation takes up that work.
