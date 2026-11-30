# Alephium

## Rated Path

The rated path is the lock on an output that holds native ALPH. A user can choose a key-based output with a signature scheme or a script hash output with a custom spend rule.

## Approach

Leman added Schnorr alongside secp256k1 ECDSA. Danube added typed key outputs that support P-256, Ed25519, and WebAuthn passkeys. WebAuthn uses P-256 with extra checks on the signed data. The node enforces each output's key type. A consensus upgrade adds new types, and users opt in by moving funds to an output with the chosen type.

## Why This Level

This meets Level 2. Native outputs support multiple schemes, and new built-in key types require consensus changes. The strongest case for Level 1 is a script hash output that can make a custom verifier the sole spend rule. The published gas schedule and size limits do not establish that a full arbitrary verifier can spend ALPH at practical cost.

## Evidence

> Unlike `P2PKH` which only supports the `SecP256K1` public keys, `P2PK` also supports the following public key types to enable more use cases such as `PassKey`:

Source: [Alephium Address Types](https://docs.alephium.org/dapps/concepts/address/), accessed 2026-11-30.

> Danube adds native support for passkeys, a modern, secure, and passwordless way to interact with blockchain apps, especially useful for embedded wallets and web apps.

Source: [Danube Upgrade FAQ](https://alephium.org/news/post/danube-upgrade-everything-you-need-to-know-faq/), accessed 2026-11-30.

## Sources
- [Leman Network Upgrade](https://alephium.org/news/post/the-leman-network-upgrade-is-live-f52c89b7dd6a/): Describes native Schnorr support and its browser wallet integration.
- [Danube Upgrade FAQ](https://alephium.org/news/post/danube-upgrade-everything-you-need-to-know-faq/): Explains passkeys and separates node, SDK, and wallet support.
- [Alephium Address Types](https://docs.alephium.org/dapps/concepts/address/): Lists public key and script hash address types.
- [Alephium Roadmap](https://alephium.org/roadmap/): Tracks wallet and application integration of passkeys.
- [Typed Key and Script Validation](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/flow/src/main/scala/org/alephium/flow/validation/TxValidation.scala): Defines node checks for the two spending paths.
- [Node Gas Schedule](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/vm/GasSchedule.scala): Defines gas costs for signature and hash instructions.
- [Protocol Limits](https://raw.githubusercontent.com/alephium/alephium/v4.7.3/protocol/src/main/scala/org/alephium/protocol/model/package.scala): Defines transaction and script limits.
- [Alephium FAQ](https://docs.alephium.org/frequently-asked-questions): Describes the option to upgrade signing rules.

## Watch List
- [Alephium Roadmap](https://alephium.org/roadmap/): Check passkey milestones for coverage in official wallets and applications.
- [Alephium Node Releases](https://github.com/alephium/alephium/releases): Check release notes for key types, consensus upgrades, and changes to script limits.
- [Alephium SDK Releases](https://github.com/alephium/alephium-web3/releases): Look for typed key signing flows and examples.
- [Alephium Wallet Releases](https://github.com/alephium/alephium-frontend/releases): Check for passkey receive, spend, and recovery support in official wallets.

## Open Questions
- Which official wallets cover passkey creation, spending, and recovery without a separate application?
- Can a full-strength custom verifier authorize an ALPH script hash spend within practical gas and size limits?
