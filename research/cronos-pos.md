# Cronos POS

## Rated Path

The rated path is an account-signed bank send of native CRO on Cronos POS. This chain issues CRO and has its own account format. Cronos EVM and validator signatures are separate paths.

## Approach

CRO accounts can use secp256k1 or P-256 ECDSA. The Draco II upgrade added P-256 after a governance vote. The protocol validates the key stored for the sending account. An upgrade is needed to add another key type. The v9 ML-DSA change applies to cross-chain headers and leaves user signing rules unchanged.

## Why This Level

Level 2 fits because one protocol accepts more than one account signing scheme and users can opt into the installed types. Level 3 would fit a chain with one fixed scheme and a migration plan. The mainnet addition of P-256 puts Cronos POS beyond that case. The account path still uses a protocol-defined set of verifiers.

## Evidence

> the new types of public keys and signing algorithms are supported, including secp256r1/NIST P-256.

Source: [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/for-users/wallets/chain-id), accessed 2026-11-30.

> The public key and other data that are required for proper transaction validation are stored in an `Account` object.

Source: [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/for-users/wallets/chain-id), accessed 2026-11-30.

## Sources

- [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/cronos-pos-chain-protocol/chain-details/chain-id): Lists account and consensus keys. This link redirects to the wallet reference.
- [Draco II Proposal](https://github.com/crypto-org-chain/chain-main/discussions/641): Describes adding P-256 as a user key type.
- [Draco II Activation](https://medium.com/crypto-org-chain/draco-phase-ii-of-the-crypto-org-chain-is-now-live-8fad8b9b127): Confirms the upgrade took effect after a governance vote.
- [Cronos POS FAQ](https://docs.cronos-pos.org/resources-and-support/faq-and-troubleshooting): Identifies Cronos POS as the native CRO issuer.
- [Cronos POS v8 Transaction Checks](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/app/ante.go): Shows where the chain calls the SDK account signature checks.
- [Cronos POS v8 Application](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/app/app.go): Shows the SDK signature gas check selected by the application.
- [Cronos POS v8 Dependencies](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/go.mod): Pins the SDK used by the release.
- [Pinned Cosmos SDK Signature Checks](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/74750d6b782e/x/auth/ante/sigverify.go): Includes Ed25519 in the gas check. This alone does not establish account-level use.
- [Cronos POS v9 Cross-Chain Verification Change](https://github.com/crypto-org-chain/chain-main/pull/1328): Limits the ML-DSA change to cross-chain header verification.

## Watch List

- [Cronos POS Releases](https://github.com/crypto-org-chain/chain-main/releases): Scan release notes for additions to bank-send keys and upgrade instructions.
- [Cronos POS Governance Discussions](https://github.com/crypto-org-chain/chain-main/discussions): Check new upgrade proposals for user key types, governance decisions, and migration steps.
- [Cronos POS Protocol Documentation](https://docs.cronos-pos.org/cronos-pos-chain-protocol/chain-details/chain-id): Compare the account and consensus key lists on each update.
- [Cronos POS Pull Requests](https://github.com/crypto-org-chain/chain-main/pulls): Search new changes for signature verification and distinguish bank sends from cross-chain verification.

## Open Questions

- Progress contradiction: Draco II added a new user signing scheme on mainnet. This conflicts with the definition of no roadmap or work. The lack of a newer public wallet roadmap is a separate point.
- What confirmed mainnet sends show sustained use of P-256? Can a native CRO bank send use Ed25519 end to end? The SDK gas check lists it, while the key reference assigns it to consensus.
