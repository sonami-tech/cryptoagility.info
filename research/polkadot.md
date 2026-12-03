# Polkadot

## Rated Path

The rated path is a signed transfer of native DOT on Polkadot Hub. The runtime checks the signature against the sender’s account ID and charges the normal transaction fee. Validator session keys and separate contract wallets are not this path.

## Approach

The Hub uses the `MultiSignature` type for native signatures. Ed25519 and Sr25519 check against the account ID as a public key. The secp256k1 variant checks a recovered key against the account ID derived from that key. The `Eth` variant is another encoding for secp256k1, not another scheme. Governance can upgrade the runtime. A new verifier can also need a node update.

## Why This Level

Level 2 reuses the Hub’s native transaction signature slot and its `ChargeAssetTxPayment` fee rule. The SDK verifies each `MultiSignature` variant against the account ID, and the Hub uses the same fee extension for those variants. The SDK code shows that a key from the old account does not authorize the new key’s account. The `Eth` addition also shows that the signature slot can take a new verifier branch and key encoding without a new spending or fee model. Fellowship RFC 165 proposes an SLH-DSA account with a public-key hash and a new host verifier. A separate hybrid migration proposal would add rules for existing accounts, but that is not required to add an opt-in signature variant.

RFC 165 derives the SLH-DSA account ID from a hash and does not say how it keeps Sr25519 and Ed25519 out of that account. Sr25519 and Ed25519 read the account ID as a public key. A user can still hold DOT under the new scheme alone by choosing a key whose hashed account ID is not a valid curve point, so no classical key controls it. Algorand handles its Falcon accounts the same way. This passes the positive-evidence test, but the draft should state the exclusion. The curve-point check is inferred from the SDK verify code and has not been tested.

The strongest case for Level 1 is a Revive contract that holds DOT. The available virtual machine benchmarks and weights leave open whether a full custom-signature spend can pay its own fee and get included at practical cost under heavy demand.

## Evidence

> Account keys are keys that are meant to control funds.

Source: [Polkadot User Cryptography](https://developers.polkadot.com/wiki/learn/learn-cryptography/), accessed 2026-11-30.

> An ECDSA/SECP256k1 signature but with a different address derivation.

Source: [Polkadot SDK MultiSignature Reference](https://paritytech.github.io/polkadot-sdk/master/sp_runtime/enum.MultiSignature.html), accessed 2026-11-30.

> The runtime is stored on the blockchain itself.

Source: [Polkadot Runtime Upgrades](https://developers.polkadot.com/wiki/learn/learn-runtime-upgrades/), accessed 2026-11-30.

> AssetHub and Polkadot Vault add support for SLH-DSA-SHAKE-128s signatures too.

Source: [Revised Fellowship Account Draft](https://raw.githubusercontent.com/burdges/Polkadot-RFCs/pq_accounts/text/0000-pq_accounts.md), accessed 2026-11-30.

> `pallet_asset_conversion_tx_payment::ChargeAssetTxPayment<Runtime>,`

Source: [Polkadot Hub v2.6.0 Runtime](https://raw.githubusercontent.com/polkadot-fellows/runtimes/v2.6.0/system-parachains/asset-hubs/asset-hub-polkadot/src/lib.rs#L1844-L1848), accessed 2026-11-30.

> `Self::Sr25519(sig) => sig.verify(msg, &who.into()),`

Source: [Polkadot SDK Signature Verification](https://raw.githubusercontent.com/paritytech/polkadot-sdk/50372ea7fa3601d43db7e9200d8b249c67dbdf66/substrate/primitives/runtime/src/lib.rs), accessed 2026-11-30.

## Sources
- [Polkadot User Cryptography](https://developers.polkadot.com/wiki/learn/learn-cryptography/): Separates user account keys from session keys.
- [Polkadot SDK MultiSignature Reference](https://paritytech.github.io/polkadot-sdk/master/sp_runtime/enum.MultiSignature.html): Lists the runtime signature variants.
- [Polkadot Hub Runtime Source](https://raw.githubusercontent.com/polkadot-fellows/runtimes/main/system-parachains/asset-hubs/asset-hub-polkadot/src/lib.rs): Shows the Hub account and transaction types and the Revive configuration.
- [Polkadot SDK Ethereum-Style Account Change](https://github.com/paritytech/polkadot-sdk/pull/8757): Explains the Ethereum-style account variant.
- [Polkadot Runtime Upgrades](https://developers.polkadot.com/wiki/learn/learn-runtime-upgrades/): Explains how the network upgrades its runtime.
- [Release of Smart Contracts on Polkadot](https://forum.polkadot.network/t/release-of-smart-contracts-on-polkadot/16848): Documents the Revive contract path on the Hub.
- [PolkaVM and the Revive Runtime Target](https://paritytech.github.io/revive/developer_guide/target.html): Explains the contract compilation target.
- [Parity PolkaVM Benchmarks](https://github.com/paritytech/polkavm/blob/master/BENCHMARKS.md): Measures standalone virtual machine workloads.
- [Polkadot Hub Revive Weights](https://raw.githubusercontent.com/polkadot-fellows/runtimes/main/system-parachains/asset-hubs/asset-hub-polkadot/src/weights/pallet_revive.rs): Defines weights for runtime contract operations.
- [Fellowship RFC 165: Post-Quantum Accounts](https://github.com/polkadot-fellows/RFCs/pull/165): Tracks the account migration proposal.
- [Revised Fellowship Account Draft](https://raw.githubusercontent.com/burdges/Polkadot-RFCs/pq_accounts/text/0000-pq_accounts.md): Proposes opt-in hash-based accounts and a hybrid migration path.
- [Polkadot Hub v2.6.0 Runtime](https://raw.githubusercontent.com/polkadot-fellows/runtimes/v2.6.0/system-parachains/asset-hubs/asset-hub-polkadot/src/lib.rs): Shows the native signature type and fee extension in a tagged Hub release.
- [Polkadot SDK Signature Verification](https://raw.githubusercontent.com/paritytech/polkadot-sdk/50372ea7fa3601d43db7e9200d8b249c67dbdf66/substrate/primitives/runtime/src/lib.rs): Shows how the signature variants check the signer’s account ID.
- [Polkadot SDK Parachain Signature Type](https://paritytech.github.io/polkadot-sdk/master/parachains_common/type.Signature.html): Identifies the standard parachain signature type as `MultiSignature`.

## Watch List
- [Fellowship RFC 165](https://github.com/polkadot-fellows/RFCs/pull/165): Check revisions for scheme choices, account migration, and links to implementations.
- [Fellowship Runtime Releases](https://github.com/polkadot-fellows/runtimes/releases): Check Hub release notes for account rules and activation details.
- [Polkadot SDK Releases](https://github.com/paritytech/polkadot-sdk/releases): Check for verifier host calls, signature types, and signer tooling.
- [Revive Releases](https://github.com/paritytech/revive/releases): Check for contract backends and full native DOT spend benchmarks.

## Open Questions
- What weight and fees does a full native DOT spend with a custom contract verifier incur on the Hub?
- How will the SLH-DSA account encoding exclude older signature paths in the shared account ID space?
