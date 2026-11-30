# TRON

## Rated Path

Native transaction permissions control funds in TRON accounts. Validators check the signatures against the weight threshold of the selected owner or active permission. Contract vaults and block producer keys are separate paths.

## Approach

TIP-899 adds Falcon-512 and ML-DSA-44 to the native permission checks alongside secp256k1 ECDSA. A transaction can combine signatures from enabled schemes to meet one threshold. An account can replace its authorized keys through a permission update without moving its funds. The client must implement each new scheme, then the committee must vote to enable it. Bandwidth depends on transaction size, so larger signatures cost more Bandwidth. The P-256 contract verifier does not change native account permissions.

## Why This Level

The design meets Level 2: it supports multiple schemes and lets users opt in through an account update after a protocol upgrade and vote. Level 3 is the strongest alternative if only mainnet rules are counted before a second scheme is enabled. The protocol does not let users add their own native verifiers, so this is not Level 1.

## Evidence

> A permission is authorized when the sum of signing weights meets or exceeds the threshold.

Source: [Account Permission Management](https://developers.tron.network/docs/multi-signature#threshold-and-weight), accessed 2026-11-30.

> The contract replaces the complete permission configuration: even if you only want to change one active permission, you must submit the new owner permission and the complete active-permission list.

Source: [Account Permission Management](https://developers.tron.network/docs/multi-signature#updating-permissions), accessed 2026-11-30.

> Each algorithm is gated by an independent on-chain governance proposal and is disabled by default.

Source: [TIP-899](https://github.com/tronprotocol/tips/issues/899#issue-4782013024), accessed 2026-11-30.

> Two schemes are supported, each activated independently by committee proposal:

Source: [Nile Client Release](https://github.com/tron-nile-testnet/nile-testnet/releases/tag/GreatVoyage-Nile-v4.8.2-PQ1-build1), accessed 2026-11-30.

## Sources

- [Account Permission Management](https://developers.tron.network/docs/multi-signature): Defines account thresholds and permission updates.
- [Signature Validation](https://developers.tron.network/docs/transaction-signature-validation): Describes secp256k1 transaction signatures and permission selection.
- [Resource Model](https://developers.tron.network/docs/resource-model): Explains Bandwidth and contract execution charges.
- [TIP-899](https://github.com/tronprotocol/tips/issues/899): Specifies mixed signatures, independent activation controls, and contract verifiers.
- [Nile Client Release](https://github.com/tron-nile-testnet/nile-testnet/releases/tag/GreatVoyage-Nile-v4.8.2-PQ1-build1): Records both verifier implementations and the fork gate for committee proposals.
- [Pyrrho Release](https://github.com/tronprotocol/java-tron/releases/tag/GreatVoyage-v4.8.2): Records P-256 verification in the contract VM.
- [TRON DAO Announcement](https://trondao.org/announcements/tron-dao-discusses-compliance-quantum-readiness-and-law-enforcement-dialogue-at-interpol-ntf): Describes the Nile signature tests.
- [Committee and Proposals](https://developers.tron.network/docs/committee): Explains how the committee votes on activation parameters.
- [GetChainParameters Reference](https://developers.tron.network/reference/wallet-getchainparameters): Identifies network endpoints and explains omitted values.
- [Mainnet Parameters](https://api.trongrid.io/wallet/getchainparameters): Reports the mainnet scheme flags.
- [Nile Parameters](https://nile.trongrid.io/wallet/getchainparameters): Reports the Nile scheme flags.

## Watch List

- [TRON Improvement Proposals](https://github.com/tronprotocol/tips/issues): Check issues for TIP-899 changes, new schemes, and key storage proposals.
- [Java-Tron Releases](https://github.com/tronprotocol/java-tron/releases): Check release notes for native verifiers and activation instructions.
- [Nile Client Releases](https://github.com/tron-nile-testnet/nile-testnet/releases): Check release notes for changes to signature formats and permission tests.
- [Mainnet Parameters](https://api.trongrid.io/wallet/getchainparameters): Check the JSON response for the Falcon-512 and ML-DSA-44 activation flags.
- [Nile Parameters](https://nile.trongrid.io/wallet/getchainparameters): Compare the testnet flags with the mainnet flags.

## Open Questions

- What are the full Bandwidth costs of equivalent transfers and permission updates with each new signature scheme?
- What recovery path can users keep if governance disables the only scheme that can meet an account's owner threshold?
