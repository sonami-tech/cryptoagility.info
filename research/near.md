# NEAR

## Rated Path
The rated path is a native transfer signed by a full-access key. The protocol checks the signature against an access key on the account. This rates direct authorization of user funds, not a contract that a separate signer calls.

## Approach
NEAR adds a signature scheme through a protocol upgrade that adds a new key type. After the upgrade, a user adds a key of the new type to an existing account and deletes the old keys, so the account name and funds stay in place. ML-DSA-65 was added this way as a third scheme next to Ed25519 and secp256k1. A later upgrade added universal accounts that can start with ML-DSA-65 keys, and a contract host function that verifies ML-DSA-65 signatures. Validator keys remain Ed25519 only.

## Why This Level
NEAR meets the Level 2 rule. The protocol supports more than one scheme, a new scheme needs a protocol upgrade that validators vote in, and users then opt in by adding a key. Users cannot add a scheme to the native key list without an upgrade.

The strongest case for Level 1 is a contract-controlled account. A user can remove all keys and let a contract with a custom verifier control the funds. A historical benchmark measured verification in guest Wasm code at about 21 to 26 times slower than native code, so cost is a concern. Such a contract also runs only when a transaction signed by a native key calls it. The roadmap lists External Contract Calls, which would let contracts accept transactions with their own verification logic. If that ships, the Level 1 case needs a new review.

## Evidence
> a user concerned about the quantum threat can add an ML-DSA-65 access key to their account now. This requires no change to how accounts are created and no migration of existing state.

Source: [NEP-645: ML-DSA-65 Post-Quantum Transaction Signatures](https://raw.githubusercontent.com/near/NEPs/master/neps/nep-0645.md), accessed 2026-11-30.

> Stabilized the FIPS 204 ML-DSA-65 post-quantum signature scheme as a third transaction-signature and access-key scheme alongside ed25519 and secp256k1.

Source: [nearcore 2.13.0 release](https://github.com/near/nearcore/releases/tag/2.13.0), accessed 2026-11-30.

> All NEAR accounts can hold multiple keys from different schemes at the same time, allowing for a mix of classical and post-quantum keys if desired.

Source: [NEAR Docs: Access Keys](https://docs.near.org/protocol/accounts-contracts/access-keys), accessed 2026-11-30.

> Since there are already multiple, adding another is feasible by design.

Source: [Preparing NEAR for the Quantum Computing Era](https://www.near.org/blog/making-near-protocol-post-quantum-safe), accessed 2026-11-30.

> host function so contracts can verify FIPS 204 ML-DSA-65 signatures on-chain.

Source: [nearcore 2.14.0 release](https://github.com/near/nearcore/releases/tag/2.14.0), accessed 2026-11-30.

## Sources
- [Preparing NEAR for the Quantum Computing Era](https://www.near.org/blog/making-near-protocol-post-quantum-safe): The account model uses rotatable access keys, multiple schemes make another feasible, and hardware wallets need further work.
- [NEP-645: ML-DSA-65 Post-Quantum Transaction Signatures](https://raw.githubusercontent.com/near/NEPs/master/neps/nep-0645.md): Specifies ML-DSA-65 access keys and transaction signatures, the extra 100 Ggas verification fee, hashed on-trie keys, and the out-of-scope items such as validator keys.
- [NEAR Protocol Brings Quantum-Safe Signing to Mainnet](https://www.prnewswire.com/news-releases/near-protocol-brings-quantum-safe-signing-to-mainnet-302829646.html): NEAR announced that the 2.13 upgrade put ML-DSA signing on mainnet and that accounts can rotate keys to ML-DSA.
- [nearcore 2.13.0 release](https://github.com/near/nearcore/releases/tag/2.13.0): Stabilizes ML-DSA-65 as a third transaction-signature and access-key scheme.
- [nearcore 2.14.0 release](https://github.com/near/nearcore/releases/tag/2.14.0): Adds the `ml_dsa_verify` host function and its fees, and stabilizes universal accounts.
- [Runtime config 87 at nearcore 2.14.0](https://raw.githubusercontent.com/near/nearcore/2.14.0/core/parameters/res/runtime_configs/87.yaml): Turns on `ml_dsa_verify_host_fn` at protocol version 87.
- [Protocol feature versions at nearcore 2.14.0](https://raw.githubusercontent.com/near/nearcore/2.14.0/core/primitives-core/src/version.rs): Assigns `PostQuantumSignatures` to protocol 85 and `UniversalAccounts` to protocol 88.
- [NEAR Docs: Protocol RPC](https://docs.near.org/api/rpc/protocol): Shows how to read the protocol version and configuration at a block.
- [NEAR Docs: Address (Account ID)](https://docs.near.org/protocol/accounts-contracts/account-id): Describes named, implicit, deterministic, and universal accounts. Universal accounts can start with ML-DSA-65 keys, and implicit accounts use Ed25519 only.
- [NEAR Docs: Access Keys](https://docs.near.org/protocol/accounts-contracts/access-keys): Lists the three supported schemes, mixed keys on one account, hashed ML-DSA-65 key storage, and locked contract-only accounts.
- [NEAR Docs: NEAR CLI](https://docs.near.org/tools/cli): Shows how to generate an ML-DSA-65 key and add it to an existing account.
- [NEAR Roadmap: Underway](https://roadmap.near.org/underway): Lists Post-Quantum Accounts & Host Functions, Universal Implicit Accounts, and External Contract Calls as active work.
- [NEAR Mobile 4.1: Post-Quantum Vaults](https://www.nearmobile.app/blog/near-mobile-4-1-post-quantum-vaults): A wallet signs with ML-DSA-65 in new vault accounts, existing accounts cannot convert, and Ledger support is still in progress.
- [NEP-364 (pinned)](https://raw.githubusercontent.com/near/NEPs/56d08f0058a5f18f4b954bd6131a6e295c00cf80/neps/nep-0364.md): Records that guest Wasm signature verification ran 20.75 to 25.64 times slower than native code.

## Watch List
- [nearcore releases](https://github.com/near/nearcore/releases): Look for new key types, new signature host functions, and changes to ML-DSA-65 fees. Check the release feed at `https://github.com/near/nearcore/releases.atom`.
- [NEPs pull requests](https://github.com/near/NEPs/pulls): Look for new signature proposals and status changes to NEP-645. Open drafts include NEP-649 (ML-DSA-65 key derivation from BIP-39 seeds) and NEP-666 (contract-level verification interface).
- [NEAR Roadmap: Underway](https://roadmap.near.org/underway): Look for Post-Quantum Accounts & Host Functions and External Contract Calls moving to shipped. Compare the page text between updates.
- [NEAR Docs: Access Keys](https://docs.near.org/protocol/accounts-contracts/access-keys): Look for new rows in the signature scheme table.
- [NEAR Docs: Protocol RPC](https://docs.near.org/api/rpc/protocol): Use `status` or `EXPERIMENTAL_protocol_config` on the mainnet RPC to confirm which protocol version is live after each release.
- [Near One blog](https://blog.nearone.org/): Look for post-quantum research updates, including validator keys and seed-proof recovery.
- [NEAR Mobile blog](https://www.nearmobile.app/blog): Look for Ledger support and for conversion of existing accounts to ML-DSA-65 keys.

## Open Questions
- Hardware wallets do not yet sign with ML-DSA-65. Check when Ledger or other hardware wallets add support.
- The roadmap dashboard still lists Post-Quantum Accounts & Host Functions and Universal Implicit Accounts as underway, while nearcore 2.14.0 enables both and mainnet reports protocol 88. Confirm whether the dashboard is out of date or whether more work remains in these items.
- NEP-645 still shows the status Draft, although the feature is live on mainnet.
- The 2.14.0 release notes list ML-DSA-65 cost-charging fixes as protocol changes, but `version.rs` assigns `FixMlDsaCostCharging` to protocol 157. Confirm when these fixes take effect on mainnet.
- ML-DSA-65 keys from the CLI have no seed phrase. NEP-649 for seed-based derivation is still a draft.
- If External Contract Calls ships, review whether a contract with a custom verifier can authorize transfers alone at practical cost, which bears on the Level 1 case.
- Hardware wallet signing, validator keys, and seed-proof recovery are unfinished, while account signing, key rotation, universal accounts, and contract verification are live. Decide whether the unfinished items belong to the user signing roadmap that progress measures.
