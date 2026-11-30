# Mina

## Rated Path

Standard Mina payments and transaction fee payers use Schnorr signatures over Pallas. This is the native payment path. A zkApp can hold MINA behind a proof, but this does not replace the fee payer's native signature.

## Approach

A native signature change would require a consensus upgrade. The roadmap's quantum-resistance goal covers the proof system, not the native payment signature. A zkApp can require a proof that it checked a custom signature. The user generates that proof off-chain, and Mina checks it against the account's verification key.

## Why This Level

The No Crypto Agility rule applies to native payments: there is one fixed signature scheme and no identified official plan to migrate it. The strongest case for Level 3 is that users could move funds to a proof-authorized zkApp. MinAA illustrates that option as an application wallet. It leaves the native signer and fee-payer rules in place. A proof wallet also raises a case for Level 1. The ECDSA circuit shows that a custom check can work, while the full proving cost for arbitrary schemes remains unmeasured.

## Evidence

> This document proposes a standard for Mina Schnorr signatures over
> the elliptic curve [Pallas Pasta](https://o1-labs.github.io/proof-systems/specs/pasta.html).

Source: [Mina Schnorr Signature Specification](https://raw.githubusercontent.com/MinaProtocol/mina/develop/docs/specs/signatures/description.md), accessed 2026-11-30.

> If the authorization field has a proof attached, it means the transaction is authorized by a proof that is checked against the verification key of the account.

Source: [o1Labs zkApp Permissions](https://docs.o1labs.org/o1js/zkapps/permissions#authorization), accessed 2026-11-30.

> Berkeley introduced a new transaction format supporting zkApp commands alongside traditional payment and delegation transactions.

Source: [Berkeley Network Upgrade](https://docs.minaprotocol.com/network-upgrades/berkeley#new-transaction-model), accessed 2026-11-30.

## Sources

- [Mina Schnorr Signature Specification](https://raw.githubusercontent.com/MinaProtocol/mina/develop/docs/specs/signatures/description.md): Specifies Schnorr over Pallas.
- [Berkeley Network Upgrade](https://docs.minaprotocol.com/network-upgrades/berkeley): Records the addition of zkApps alongside standard payments.
- [Mina Roadmap](https://minaprotocol.com/mina-roadmap): Describes quantum resistance as a proof-system goal and lists account abstraction separately.
- [Mina zkApp Transaction Code](https://raw.githubusercontent.com/MinaProtocol/mina/develop/src/lib/mina_base/zkapp_command.ml): Requires signature authorization for the fee payer.
- [Mina Improvement Proposal Index](https://github.com/MinaProtocol/MIPs/tree/main/MIPS): Lists protocol proposals and provides a place to check for a native migration plan.
- [o1Labs zkApp Permissions](https://docs.o1labs.org/o1js/zkapps/permissions): Defines proof-based spend authorization and verification-key permissions.
- [o1Labs zkApp Execution and Limits](https://docs.o1labs.org/o1js/zkapps/intro): Explains off-chain proving, on-chain verification, and account update limits.
- [o1js P-256 Support and Circuit Costs](https://github.com/o1-labs/o1js/pull/1885): Reports about 32,000 constraints for secp256k1 ECDSA and about 40,000 for P-256 ECDSA.
- [MinAA Wallet Proposal](https://forums.minaprotocol.com/t/smart-contract-wallet-account-abstraction/6352): Describes an application-level wallet and its limits.
- [MinAA Wallet Prototype](https://github.com/zkzoomer/minaa): Provides example contract code for custom signature checks.
- [Mina Proof Systems Repository](https://github.com/o1-labs/proof-systems): Documents the proof-system libraries separately from native payment authorization.
- [Mina 4.0.4 Release](https://github.com/MinaProtocol/mina/releases/tag/4.0.4): Describes a block-state check, not a signature migration.

## Watch List

- [Mina Improvement Proposals](https://github.com/MinaProtocol/MIPs/tree/main/MIPS): Look for a native payment or fee-payer signature proposal.
- [Mina Node Releases](https://github.com/MinaProtocol/mina/releases): Look for hard-fork rules and transaction authorization changes.
- [Mina Roadmap](https://minaprotocol.com/mina-roadmap): Check whether the proof-system work expands to native signatures.
- [o1js Releases](https://github.com/o1-labs/o1js/releases): Look for verifier support, proving benchmarks, and permission changes.
- [Mina Research Forum](https://forums.minaprotocol.com/): Look for wallet prototypes that show practical proof-authorized transfers.

## Open Questions

- Is there an official plan to migrate ordinary payer and fee-payer keys, separate from proof-system migration?
- Can a proof-only zkApp wallet show practical end-to-end proving cost for a post-quantum scheme? How would its verification key and spending policy survive a proof-system upgrade?
