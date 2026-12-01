# Dash

## Rated Path

The rated path is a Dash Core output that holds native DASH. Ordinary payments use a locking script that checks a secp256k1 ECDSA signature. Dash Platform identity keys and shielded credits do not authorize Core outputs.

## Approach

Dash Core defines the available signature checks. DIP-20 added a check for signed data that still uses secp256k1 ECDSA. Core pull request 8089 prototypes Schnorr spends through Taproot. It defines a new output and carries Taproot spend data in `scriptSig`.

## Why This Level

Level 3 starts at the rule that interprets a Core output's spend condition. Pull request 8089 gives Pay-to-Taproot its own output rule, with a key path and a script path that proves inclusion in a committed tree. This changes what the output commits to. The strongest case for None is that the prototype is experimental and has no release commitment. It still qualifies as public Core developer work.

## Evidence

> Dash uses the Elliptic Curve Digital Signature Algorithm (ECDSA) with the secp256k1 curve;

Source: [Dash Core Transaction Guide](https://docs.dash.org/en/stable/docs/core/guide/transactions.html), accessed 2026-11-30.

> Such a key signs state transitions like an ECDSA or BLS key does, and can be the master key of an identity.

Source: [Dash Platform Pull Request 6354](https://github.com/dashpay/platform/pull/6354#issue-6639075205), accessed 2026-11-30.

> `VerifyScript` dispatches on `IsPayToTaproot()` before any legacy evaluation

Source: [Dash Core Taproot Prototype](https://github.com/dashpay/dash/pull/8089), accessed 2026-11-30.

## Sources

- [Dash Core Transaction Guide](https://docs.dash.org/en/stable/docs/core/guide/transactions.html): The guide describes Core payment scripts and secp256k1 signatures.
- [DIP-20](https://github.com/dashpay/dips/blob/master/dip-0020.md): The proposal describes the Script additions and the signature check for data.
- [Dash Core Script Limits](https://raw.githubusercontent.com/dashpay/dash/master/src/script/script.h): The client defines limits on script elements, operations, and size.
- [Dash Roadmap](https://www.dash.org/roadmap/): The roadmap separates Core payment work from Platform upgrades.
- [Dash Platform Shielded Pool](https://docs.dash.org/projects/platform/en/latest/docs/protocol-ref/shielded-pool.html): The specification describes RedPallas spends and withdrawals to Core addresses.
- [Dash Platform Pull Request 6354](https://github.com/dashpay/platform/pull/6354): The proposal specifies ML-DSA-65 keys for Platform identity state transitions.
- [Dash Core Taproot Prototype](https://github.com/dashpay/dash/pull/8089): Describes the new output and spend rules for Schnorr.
- [Dash Core Group](https://www.dash.org/dcg/): Lists the author of the Taproot prototype as a Core developer.

## Watch List

- [Dash Improvement Proposals](https://github.com/dashpay/dips): Look for new signature checks or payment output types in Dash Core.
- [Dash Core Releases](https://github.com/dashpay/dash/releases): Check for activation of changes to Core payment scripts or signature rules.
- [Dash Roadmap](https://www.dash.org/roadmap/): Check whether any signature migration explicitly applies to Core payments.
- [Dash Platform Releases](https://github.com/dashpay/platform/releases): Track identity key support separately from Core payment changes.

## Open Questions

None.
