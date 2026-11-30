# Stacks

## Rated Path

The rated path is a standard Stacks account spending STX. SIP-005 defines native authorization for single-key and multisignature accounts using secp256k1 ECDSA. A smart contract can control its own funds, with a standard account submitting the transaction.

## Approach

The Satoshi Upgrades roadmap calls for a post-quantum transition through Stacks governance. A new native account signature rule requires a protocol upgrade. Clarity supplies P-256 and Ed25519 checks for contracts. Stacks Labs also demonstrated a Lamport-signed sBTC withdrawal from a Clarity vault on mainnet. A separate Stacks account paid the fee. The vault controls the sBTC it holds, while custody of the underlying BTC follows Bitcoin's rules.

## Why This Level

Level 3 fits because standard accounts have one signature scheme and the roadmap gives an upgrade path. Built-in P-256 and Ed25519 checks are the strongest case for Level 2. They serve Clarity contracts and leave standard account authorization unchanged. The Lamport demo tests a contract authorization rule, while the native transition requires changes to the rules for standard accounts.

## Evidence

> Only standard accounts can originate and pay for transactions.

Source: [SIP-005](https://github.com/stacksgov/sips/blob/main/sips/sip-005/sip-005-blocks-and-transactions.md), accessed 2026-11-30.

> In Clarity 5 and above, `secp256r1-verify` will no longer double-hash its input.

Source: [SIP-039](https://github.com/stacksgov/sips/blob/main/sips/sip-039/sip-039-clarity5.md), accessed 2026-11-30.

> Stacks will move to post-quantum cryptography so that Bitcoin Capital Markets and compliant privacy run on security designed to outlast the quantum transition.

Source: [Satoshi Upgrades Roadmap](https://www.stacks.co/blog/what-are-the-satoshi-upgrades-muneeb-alis-three-frontier-plan-for-stacks-through-2030), accessed 2026-11-30.

> A separate Stacks account submits the message and pays the transaction fee.

Source: [Stacks Labs sBTC Transfer Report](https://www.stacks.co/blog/the-first-post-quantum-sbtc-transfer-on-stacks-mainnet), accessed 2026-11-30.

## Sources

- [SIP-005](https://github.com/stacksgov/sips/blob/main/sips/sip-005/sip-005-blocks-and-transactions.md): The specification defines standard accounts and their authorization rules.
- [SIP-039](https://github.com/stacksgov/sips/blob/main/sips/sip-039/sip-039-clarity5.md): The proposal specifies P-256 verification behavior in Clarity.
- [Epoch 4.0 Consensus Changes](https://docs.stacks.co/reference/epoch-4-0-consensus-changes.md): The guide identifies the Ed25519 verifier in Clarity 6.
- [Satoshi Upgrades Roadmap](https://www.stacks.co/blog/what-are-the-satoshi-upgrades-muneeb-alis-three-frontier-plan-for-stacks-through-2030): The roadmap describes the governance path for a post-quantum transition.
- [Mainnet Lamport Demo Results](https://github.com/stx-labs/stacks-quantum/blob/main/mainnet/Mainnet-demo-result.md): The results identify the vault withdrawal, transaction, and fee.
- [Stacks Labs sBTC Transfer Report](https://www.stacks.co/blog/the-first-post-quantum-sbtc-transfer-on-stacks-mainnet): The report explains the separate fee payer and distinguishes the vault from Bitcoin reserve custody.

## Watch List

- [Stacks Improvement Proposals](https://github.com/stacksgov/sips/pulls): Look for a new standard account authorization type and a migration procedure.
- [Stacks Core Releases](https://github.com/stacks-network/stacks-core/releases): Check for native signature changes and the network epochs that activate them.
- [Stacks Labs Quantum Research](https://github.com/stx-labs/stacks-quantum): Look for tests of standard account or fee-payer validation with a new scheme.
- [Satoshi Upgrades Roadmap](https://www.stacks.co/blog/what-are-the-satoshi-upgrades-muneeb-alis-three-frontier-plan-for-stacks-through-2030): Follow updates on scheme selection and governance approval.

## Open Questions

- Which scheme will Stacks choose for standard accounts, and how will existing accounts move their funds to it?
