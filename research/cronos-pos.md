# Cronos POS

## Rated Path

The rated path is a bank send of native CRO on Cronos POS. A user can sign and pay the fee with the sending account. Validator signatures and Cronos EVM are separate.

## Approach

The governance-approved Draco II upgrade added P-256 as a user key. P-256 derives a different address, but the same account and bank-send rules apply. PR #1328 adds ML-DSA-65 verification for cross-chain headers. The separate SDK integration in PR #1329 adds ML-DSA-65 account keys and meters them in the existing transaction signature checks.

## Why This Level

Level 2 fits. Draco II reused the rule that verifies a bank send with the account’s stored key and lets the first signer pay the fee. The upgrade proposal and SDK code show that P-256 added a key type and verification charge to that path. The strongest case for Level 3 is that the same upgrade added optional fee grants, but a P-256 account does not need a grant or a secp256k1 signer to spend.

## Evidence

> the new types of public keys and signing algorithms are supported, including secp256r1/NIST P-256.

Source: [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/for-users/wallets/chain-id), accessed 2026-11-30.

> The public key and other data that are required for proper transaction validation are stored in an `Account` object.

Source: [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/for-users/wallets/chain-id), accessed 2026-11-30.

> case *secp256r1.PubKey:

Source: [Cosmos SDK 0.44.4 Transaction Signature Checks](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.44.4/x/auth/ante/sigverify.go#L391-L402), accessed 2026-11-30.

> // use first signer as default if no payer specified

Source: [Cosmos SDK 0.44.4 Transaction Builder](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.44.4/x/auth/tx/builder.go#L134-L145), accessed 2026-11-30.

> New module [x/feegrant](https://docs.cosmos.network/master/modules/feegrant/): One can authorize allowance for paying for transaction fees from a different account

Source: [Draco II Proposal](https://github.com/crypto-org-chain/chain-main/discussions/641#discussion-3547526), accessed 2026-11-30.

## Sources

- [Cronos POS Chain ID and Key Types](https://docs.cronos-pos.org/cronos-pos-chain-protocol/chain-details/chain-id): Lists account and consensus keys. This link redirects to the wallet reference.
- [Draco II Proposal](https://github.com/crypto-org-chain/chain-main/discussions/641): Describes adding P-256 as a user key type.
- [Draco II Activation](https://medium.com/crypto-org-chain/draco-phase-ii-of-the-crypto-org-chain-is-now-live-8fad8b9b127): Confirms the upgrade took effect after a governance vote.
- [Cronos POS FAQ](https://docs.cronos-pos.org/resources-and-support/faq-and-troubleshooting): Identifies Cronos POS as the native CRO issuer.
- [Cronos POS v8 Transaction Checks](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/app/ante.go): Shows where the chain calls the SDK account signature checks.
- [Cronos POS v8 Application](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/app/app.go): Shows the SDK signature gas check selected by the application.
- [Cronos POS v8 Dependencies](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v8.0.1/go.mod): Pins the SDK used by the release.
- [Pinned Cosmos SDK Signature Checks](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/74750d6b782e/x/auth/ante/sigverify.go): Includes Ed25519 in the gas check. This alone does not establish account-level use.
- [Cronos POS v9 Cross-Chain Verification Change](https://github.com/crypto-org-chain/chain-main/pull/1328): Adds ML-DSA-65 verification for IBC headers.
- [Cronos POS SDK v0.55 Integration](https://github.com/crypto-org-chain/chain-main/pull/1329): Adds ML-DSA-65 to the account key types.
- [Pinned v9 Account Key Notes](https://raw.githubusercontent.com/crypto-org-chain/chain-main/4d7525f650d1f2178b2ab2f63172740b5d3421cd/doc/release-notes/v9.md#ml-dsa-65-account-keys): Describe account key setup and signature verification gas.
- [Pinned SDK Signature Checks](https://raw.githubusercontent.com/crypto-org-chain/cosmos-sdk/a2a4acb99c6fe818d7e56cfbd035790865f562d8/x/auth/ante/sigverify.go): Meter ML-DSA-65 account signatures in the existing transaction checks.
- [Draco II Application Code](https://raw.githubusercontent.com/crypto-org-chain/chain-main/v3.3.2/app/app.go): Uses the SDK’s standard account and bank transaction checks.
- [Cosmos SDK 0.44.4 Transaction Signature Checks](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.44.4/x/auth/ante/sigverify.go): Checks that the key matches the signer address and meters P-256 verification.
- [Cosmos SDK 0.44.4 Transaction Builder](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.44.4/x/auth/tx/builder.go): Defaults to the first signer for fee payment.

## Watch List

- [Cronos POS Releases](https://github.com/crypto-org-chain/chain-main/releases): Scan release notes for additions to bank-send keys and upgrade instructions.
- [Cronos POS Governance Discussions](https://github.com/crypto-org-chain/chain-main/discussions): Check new upgrade proposals for user key types, governance decisions, and migration steps.
- [Cronos POS Protocol Documentation](https://docs.cronos-pos.org/cronos-pos-chain-protocol/chain-details/chain-id): Compare the account and consensus key lists on each update.
- [Cronos POS Pull Requests](https://github.com/crypto-org-chain/chain-main/pulls): Search new changes for signature verification and distinguish bank sends from cross-chain verification.

## Open Questions

- What confirmed mainnet sends show sustained use of P-256? Can a native CRO bank send use Ed25519 end to end? The SDK gas check lists it, while the key reference assigns it to consensus.
- P-256 was added in Draco II on December 7, 2021. A partial scan of 377,700 accounts found no P-256 or Ed25519 keys. With no confirmed P-256 spend, `statusNow` is One Classical Scheme.
