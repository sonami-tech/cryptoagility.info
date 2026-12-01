# Mina

## Rated Path

The rated path is a native MINA payment. Standard payments use Schnorr over Pallas. A zkApp can hold MINA behind a proof, but MIP-4 still requires a native signature for the transaction fee payer.

## Approach

A proof wallet such as MinAA can check a different signature off-chain and use the result to authorize the spend on-chain. The protocol still requires a Schnorr fee signature. The Mina roadmap lists account abstraction and key changes. Core pull request 11649 tried proof-based fee payment but closed without a merge. The roadmap's separate quantum-resistance item covers the proof system.

## Why This Level

Level 3 starts at the fee-payer authorization rule. MIP-4 requires a signature there even when a proof authorizes a spend. Pull request 11649 shows the protocol change needed to let a proof wallet pay its own fees. The case for None is that the prototype was closed and the roadmap names no replacement native signature scheme. The fee authorization prototype and the account abstraction roadmap establish public work on that path.

## Evidence

> This document proposes a standard for Mina Schnorr signatures over
> the elliptic curve [Pallas Pasta](https://o1-labs.github.io/proof-systems/specs/pasta.html).

Source: [Mina Schnorr Signature Specification](https://raw.githubusercontent.com/MinaProtocol/mina/develop/docs/specs/signatures/description.md), accessed 2026-11-30.

> If the authorization field has a proof attached, it means the transaction is authorized by a proof that is checked against the verification key of the account.

Source: [o1Labs zkApp Permissions](https://docs.o1labs.org/o1js/zkapps/permissions#authorization), accessed 2026-11-30.

> Berkeley introduced a new transaction format supporting zkApp commands alongside traditional payment and delegation transactions.

Source: [Berkeley Network Upgrade](https://docs.minaprotocol.com/network-upgrades/berkeley#new-transaction-model), accessed 2026-11-30.

> The fee payer's account update contains:
> - a signature

Source: [MIP-4: Add zkApps to the Protocol](https://github.com/MinaProtocol/MIPs/blob/main/MIPS/mip-0004-zkapps.md#L105-L106), accessed 2026-11-30.

> This PR adds the ability to pay fees using a proof as authorisation.

Source: [Mina Core Proof-Based Fee Payment](https://github.com/MinaProtocol/mina/pull/11649), accessed 2026-11-30.

> Stale, and not targeted for the upcoming release. Closing.

Source: [Closure of the Mina Fee-Payment Prototype](https://github.com/MinaProtocol/mina/pull/11649#issuecomment-1718257840), accessed 2026-11-30.

> the ability to change keys without changing wallets.

Source: [Mina Roadmap](https://minaprotocol.com/mina-roadmap), accessed 2026-11-30.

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
- [MIP-4: Add zkApps to the Protocol](https://raw.githubusercontent.com/MinaProtocol/MIPs/main/MIPS/mip-0004-zkapps.md): Defines a signed fee payer and separate proof-authorized account updates.
- [Mina Core Pull Request 11649](https://github.com/MinaProtocol/mina/pull/11649): Records the prototype for proof-authorized fees and its closure without a merge.

## Watch List

- [Mina Improvement Proposals](https://github.com/MinaProtocol/MIPs/tree/main/MIPS): Look for a native payment or fee-payer signature proposal.
- [Mina Node Releases](https://github.com/MinaProtocol/mina/releases): Look for hard-fork rules and transaction authorization changes.
- [Mina Roadmap](https://minaprotocol.com/mina-roadmap): Check whether the proof-system work expands to native signatures.
- [o1js Releases](https://github.com/o1-labs/o1js/releases): Look for verifier support, proving benchmarks, and permission changes.
- [Mina Research Forum](https://forums.minaprotocol.com/): Look for wallet prototypes that show practical proof-authorized transfers.

## Open Questions

- Is there an official plan to migrate ordinary payer and fee-payer keys, separate from proof-system migration?
- Can a proof-only zkApp wallet show practical end-to-end proving cost for a post-quantum scheme? How would its verification key and spending policy survive a proof-system upgrade?
