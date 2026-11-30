# Dash

## Rated Path

The rated path is a Dash Core payment. A wallet spends DASH by satisfying the locking script on a Core transaction output. Ordinary payment signature checks use secp256k1 ECDSA. Dash Platform identities and shielded balances follow separate rules.

## Approach

Dash Core defines the signature checks available in Script. DIP-20 added operations, including a check for signatures on data that uses secp256k1. The Core client caps Script elements at 520 bytes and non-push operations at 201 per script. A new built-in payment signature scheme would require a change to Core validation rules.

## Why This Level

None fits because Core payments use one fixed signature scheme and the reviewed sources show no official migration plan for them. Script can combine checks within its limits, but the sources show no practical way to add arbitrary signature schemes on this path. Platform is the strongest case for a higher level. Its shielded spends use RedPallas, and pull request 6354 proposes ML-DSA-65 keys for Platform identities. These are Platform validation rules. Withdrawals to Core payment addresses remain subject to Core rules.

## Evidence

> Dash uses the Elliptic Curve Digital Signature Algorithm (ECDSA) with the secp256k1 curve;

Source: [Dash Core Transaction Guide](https://docs.dash.org/en/stable/docs/core/guide/transactions.html), accessed 2026-11-30.

> Such a key signs state transitions like an ECDSA or BLS key does, and can be the master key of an identity.

Source: [Dash Platform Pull Request 6354](https://github.com/dashpay/platform/pull/6354#issue-6639075205), accessed 2026-11-30.

## Sources

- [Dash Core Transaction Guide](https://docs.dash.org/en/stable/docs/core/guide/transactions.html): The guide describes Core payment scripts and secp256k1 signatures.
- [DIP-20](https://github.com/dashpay/dips/blob/master/dip-0020.md): The proposal describes the Script additions and the signature check for data.
- [Dash Core Script Limits](https://raw.githubusercontent.com/dashpay/dash/master/src/script/script.h): The client defines limits on script elements, operations, and size.
- [Dash Roadmap](https://www.dash.org/roadmap/): The roadmap separates Core payment work from Platform upgrades.
- [Dash Platform Shielded Pool](https://docs.dash.org/projects/platform/en/latest/docs/protocol-ref/shielded-pool.html): The specification describes RedPallas spends and withdrawals to Core addresses.
- [Dash Platform Pull Request 6354](https://github.com/dashpay/platform/pull/6354): The proposal specifies ML-DSA-65 keys for Platform identity state transitions.

## Watch List

- [Dash Improvement Proposals](https://github.com/dashpay/dips): Look for new signature checks or payment output types in Dash Core.
- [Dash Core Releases](https://github.com/dashpay/dash/releases): Check for activation of changes to Core payment scripts or signature rules.
- [Dash Roadmap](https://www.dash.org/roadmap/): Check whether any signature migration explicitly applies to Core payments.
- [Dash Platform Releases](https://github.com/dashpay/platform/releases): Track identity key support separately from Core payment changes.

## Open Questions

None.
