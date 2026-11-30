# XRP Ledger

## Rated Path

XRP payments draw on native mainnet accounts. The rated path is the signature that authorizes those payments. Sidechains have separate transaction rules, and Smart Escrows specify conditions for releasing escrowed funds.

## Approach

Accounts can use Ed25519 or secp256k1 ECDSA. Users can replace a regular key without moving XRP to a new account. The master key is fixed but can be disabled. The draft ML-DSA-44 design uses the same account model and gates the new scheme behind the `Quantum` amendment. An amendment needs sustained validator support to take effect.

## Why This Level

This meets Level 2. The ledger accepts more than one account signature scheme, and a network amendment must add a new scheme before users can choose it. The strongest case for Level 1 is programmable escrow. It can control an escrow release, but it does not replace native payment signatures with arbitrary schemes.

## Evidence

> The supported types of key pairs can be used interchangeably throughout the XRP Ledger as master key pairs, regular key pairs, and members of signer lists.

Source: [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys), accessed 2026-11-30.

> You can remove or replace your regular key pair at any time without changing the rest of your account.

Source: [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys), accessed 2026-11-30.

> Amendments must maintain two weeks of support from more than 80% of trusted validators to be enabled.

Source: [Amendments](https://xrpl.org/docs/concepts/networks-and-servers/amendments), accessed 2026-11-30.

> The change is gated by a new amendment, `Quantum`.

Source: [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295), accessed 2026-11-30.

## Sources
- [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys): Lists the native schemes and explains master and regular keys.
- [Amendments](https://xrpl.org/docs/concepts/networks-and-servers/amendments): Defines voting and activation rules.
- [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295): Defines the draft account signing rules and links to implementation branches.
- [Ripple Quantum Readiness Roadmap](https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/): Separates AlphaNet testing from the mainnet migration path.
- [Known Amendments](https://xrpl.org/resources/known-amendments): Lists mainnet amendments and their activation status.
- [XRP Ledger Sidechains](https://xrpl.org/docs/concepts/xrpl-sidechains): Explains how separate chains can use different rules.
- [XLS-0100: Smart Escrows](https://xls.xrpl.org/xls/XLS-0100-smart-escrows.html): Defines conditions for escrow release.

## Watch List
- [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295): Read revisions for changes to key encoding, rotation, or multisigning.
- [XRP Ledger Node Releases](https://github.com/XRPLF/rippled/releases): Check release notes for `Quantum` signing and verification support.
- [Known Amendments](https://xrpl.org/resources/known-amendments): Check for a `Quantum` entry and confirm activation with the mainnet [`feature` API](https://xrpl.org/docs/references/http-websocket-apis/public-api-methods/server-info-methods/feature).
- [Ripple Quantum Readiness Roadmap](https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/): Check roadmap updates for migration guidance and the scope of test deployments.

## Open Questions
- Will wallet tools verify that all classical signing paths are disabled after an account migrates?
