# Alephium

## Rated Path

The rated path is a native ALPH transfer from a pay-to-public-key (P2PK) output, the typed single-key path added by Danube. A script hash output can use a custom spend rule instead, but full-transfer fees and limits for custom verifiers remain open.

## Approach

Danube added the P2PK output model alongside older locks. Its key type selects secp256k1, P-256, Ed25519, or WebAuthn. A new type can use the same P2PK lock and signature list, with its own key and signature encoding and gas charge. Alephium activates consensus changes through versioned node upgrades with a network timestamp.

## Why This Level

Level 2 applies. The reused rule is that a P2PK output spends only under the verifier selected by its stored key type, and gas is paid from the transaction inputs. The tagged node code dispatches on that type and has no fallback to secp256k1. Danube’s introduction of P2PK itself was a new output model, but the live P2PK rule can take another type without a new output model.

The strongest case for Level 1 is a script hash output with a custom verifier as its only lock. Full transfers with representative custom verifiers remain unmeasured.

## Evidence

> Unlike `P2PKH` which only supports the `SecP256K1` public keys, `P2PK` also supports the following public key types to enable more use cases such as `PassKey`:

Source: [Alephium Address Types](https://docs.alephium.org/dapps/concepts/address/), accessed 2026-11-30.

> Danube adds native support for passkeys, a modern, secure, and passwordless way to interact with blockchain apps, especially useful for embedded wallets and web apps.

Source: [Danube Upgrade FAQ](https://alephium.org/news/post/danube-upgrade-everything-you-need-to-know-faq/), accessed 2026-11-30.

> checkSignature(txEnv, preImage, gasRemaining, lock.publicKey)

Source: [Typed Key and Script Validation](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/flow/src/main/scala/org/alephium/flow/validation/TxValidation.scala), accessed 2026-11-30.

> allOutSum <- outputSum.add(tx.gasFeeUnsafe)

Source: [Typed Key and Script Validation](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/flow/src/main/scala/org/alephium/flow/validation/TxValidation.scala), accessed 2026-11-30.

> if (timeStamp >= danubeHardForkTimestamp) {

Source: [Network Upgrade Selection](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/config/NetworkConfig.scala), accessed 2026-11-30.

## Sources
- [Leman Network Upgrade](https://alephium.org/news/post/the-leman-network-upgrade-is-live-f52c89b7dd6a/): Describes native Schnorr support and its browser wallet integration.
- [Danube Upgrade FAQ](https://alephium.org/news/post/danube-upgrade-everything-you-need-to-know-faq/): Explains passkeys and separates node, SDK, and wallet support.
- [Alephium Address Types](https://docs.alephium.org/dapps/concepts/address/): Lists public key and script hash address types.
- [Alephium Roadmap](https://alephium.org/roadmap/): Tracks wallet and application integration of passkeys.
- [Typed Key and Script Validation](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/flow/src/main/scala/org/alephium/flow/validation/TxValidation.scala): Defines node checks for the two spending paths.
- [Node Gas Schedule](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/vm/GasSchedule.scala): Defines gas costs for signature and hash instructions.
- [Protocol Limits](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/model/package.scala): Defines transaction and script limits.
- [Alephium FAQ](https://docs.alephium.org/frequently-asked-questions): Describes the option to upgrade signing rules.
- [Public Key Type Encoding](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/vm/PublicKeyLike.scala): Shows that the type byte selects a key encoding within the same lock.
- [WebAuthn Signature Encoding](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/vm/WebAuthn.scala): Shows that a variable-size proof can already use the existing list of signature chunks.
- [Network Upgrade Selection](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/config/NetworkConfig.scala): Uses the same timestamp method for Leman, Rhone, and Danube.
- P2PK Input Search (December 5, 2026): A node sample of 30 minutes every 12 hours from July 15, 2025, to December 4, 2026, covered 172,826 transactions. An explorer sample covered 57,913 recent inputs. All 269 P2PK inputs used secp256k1. None used P-256, Ed25519, or WebAuthn, so the shipped verifiers rate In Development. Leman Schnorr addresses are P2SH scripts that call a VM instruction, so they are off the rated path.

## Watch List
- [Alephium Roadmap](https://alephium.org/roadmap/): Check passkey milestones for coverage in official wallets and applications.
- [Alephium Node Releases](https://github.com/alephium/alephium/releases): Check release notes for key types, consensus upgrades, and changes to script limits.
- [Alephium SDK Releases](https://github.com/alephium/alephium-web3/releases): Look for typed key signing flows and examples.
- [Alephium Wallet Releases](https://github.com/alephium/alephium-frontend/releases): Check for passkey receive, spend, and recovery support in official wallets.

## Open Questions
- Which official wallets cover passkey creation, spending, and recovery without a separate application?
- Can a full-strength custom verifier authorize an ALPH script hash spend within practical gas and size limits?
- Danube added P-256, Ed25519, and WebAuthn keys to the P2PK path on July 15, 2025. A sample of 32,681 inputs found no P2PK spends, and the docs give no transfer route.
