# TRON

## Rated Path

The rated path is a native TRX transfer. The node checks the signatures against the weight threshold of the selected owner or active permission. Contract vaults and block producer keys are out of scope.

## Approach

TIP-899 adds a separate `pq_auth_sig` list to the transaction. Each entry carries the scheme, full public key, and signature. The list feeds Falcon-512 or ML-DSA-44 signatures into the existing permission threshold check. Users can replace all spend-capable permissions with new-scheme keys and keep the same account. The sender still pays for Bandwidth by transaction size. A client upgrade provides the new format, and committee proposals enable each scheme.

## Why This Level

Level 3 fits because the first rule that needs a new design is the transaction signature format. The released mainnet client has only the legacy signature list. TIP-899 adds a separate authorization list rather than adding a verifier to an existing typed slot. The strongest case for Level 2 is that TIP-899 keeps the threshold and fee rules and lets more schemes share the new list. That list is the result of the proposed change, not a live mainnet rule.

## Evidence

> A permission is authorized when the sum of signing weights meets or exceeds the threshold.

Source: [Account Permission Management](https://developers.tron.network/docs/multi-signature#threshold-and-weight), accessed 2026-11-30.

> The contract replaces the complete permission configuration: even if you only want to change one active permission, you must submit the new owner permission and the complete active-permission list.

Source: [Account Permission Management](https://developers.tron.network/docs/multi-signature#updating-permissions), accessed 2026-11-30.

> Each algorithm is gated by an independent on-chain governance proposal and is disabled by default.

Source: [TIP-899](https://github.com/tronprotocol/tips/issues/899#issue-4782013024), accessed 2026-11-30.

> Two schemes are supported, each activated independently by committee proposal:

Source: [Nile Client Release](https://github.com/tron-nile-testnet/nile-testnet/releases/tag/GreatVoyage-Nile-v4.8.2-PQ1-build1), accessed 2026-11-30.

> repeated bytes signature = 2;

Source: [Java-Tron Transaction Schema](https://github.com/tronprotocol/java-tron/blob/GreatVoyage-v4.8.2.4/protocol/src/main/protos/core/Tron.proto#L447-L451), accessed 2026-11-30.

> repeated PQAuthSig pq_auth_sig = 6; // new field

Source: [TIP-899, Signature Structure](https://github.com/tronprotocol/tips/issues/899#issue-4782013024), accessed 2026-11-30.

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
- [Java-Tron Transaction Schema](https://github.com/tronprotocol/java-tron/blob/GreatVoyage-v4.8.2.4/protocol/src/main/protos/core/Tron.proto#L447-L451): Shows the legacy signature list and no typed authorization list.

## Watch List

- [TRON Improvement Proposals](https://github.com/tronprotocol/tips/issues): Check issues for TIP-899 changes, new schemes, and key storage proposals.
- [Java-Tron Releases](https://github.com/tronprotocol/java-tron/releases): Check release notes for native verifiers and activation instructions.
- [Nile Client Releases](https://github.com/tron-nile-testnet/nile-testnet/releases): Check release notes for changes to signature formats and permission tests.
- [Mainnet Parameters](https://api.trongrid.io/wallet/getchainparameters): Check the JSON response for the Falcon-512 and ML-DSA-44 activation flags.
- [Nile Parameters](https://nile.trongrid.io/wallet/getchainparameters): Compare the testnet flags with the mainnet flags.

## Open Questions

- What are the full Bandwidth costs of equivalent transfers and permission updates with each new signature scheme?
- What recovery path can users keep if governance disables the only scheme that can meet an account's owner threshold?
