# NEAR

## Rated Path
The rated path is an ordinary NEAR transfer signed by a full-access key registered to the sending account. The sending account pays the fees. Contracts that a separate signer calls do not change this path.

## Approach
NEP-645 added ML-DSA-65 to the existing access-key model. A user can add an ML-DSA-65 key and remove all older keys without moving the funds. The upgrade added key and signature encoding, hashed key storage, size accounting, and a verification gas charge. It used NEAR’s ordinary protocol-version vote. A later upgrade added universal accounts and a contract verifier, neither of which is needed for an existing account to switch keys.

## Why This Level
Level 2 applies. The reused rule is that a registered full-access key authorizes the existing transfer and its fee comes from the sender. NEP-645 specifies the same signed transaction and access-key lookup with a new key type and an added gas charge. After deletion, an old key is no longer authorized.

The strongest case for Level 1 is a code-only account with a custom verifier. On the rated transfer path it still needs an outer native signer. NEP-667 defines a separate transaction type where the contract authorizes the call and pays from its own balance. The historical Wasm benchmark measures verifier performance.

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

> The additional verification cost is paid by the signers who incur it; classical-scheme users pay nothing extra.

Source: [NEP-645: ML-DSA-65 Post-Quantum Transaction Signatures](https://raw.githubusercontent.com/near/NEPs/master/neps/nep-0645.md), accessed 2026-11-30.

> If voting succeeds in one epoch, the protocol upgrade to version 86 is expected to happen 7-14 hours after the voting epoch ends.

Source: [nearcore 2.13.0 release](https://github.com/near/nearcore/releases/tag/2.13.0), accessed 2026-11-30.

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
- [nearcore 2.13.0 Transaction Verifier](https://raw.githubusercontent.com/near/nearcore/2.13.0/runtime/runtime/src/verifier.rs): Looks up the registered key on the sender’s account and charges that account for a direct transfer.
- [ML-DSA-65 Mainnet Transfer](https://api.nearblocks.io/v3/txns/BaR4UqHw3fe9nEcM2qTW15MheApALXsa1TeUvUUXQRG1/receipts): Records the transfer signed by the remaining ML-DSA-65 key.
- [Ed25519 Key Removal](https://api.nearblocks.io/v3/txns/JB8S3aNsJB7hQaKFrHi49S2Jcabz6Z7C7zKdFg7Hvg23/receipts): Records the removal of the original key from the same sender.
- [NEP-667: External Contract Calls](https://github.com/near/NEPs/pull/667): Specifies contract-defined authorization and fee payment in a distinct transaction type.
- [ML-DSA-65 Transfer](https://nearblocks.io/txns/BaR4UqHw3fe9nEcM2qTW15MheApALXsa1TeUvUUXQRG1): On August 26, 2026, in block 213,050,038, an account sent 1.93 NEAR and paid its own fee. Its only access key at that block was an ML-DSA-65 full-access key. secp256k1 was present at launch, so it is not a finished addition.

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
- Is there an earlier ML-DSA-65-only transfer between July 20 and August 26, 2026?
