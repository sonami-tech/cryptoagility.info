# Quant Fusion

## Rated Path

Fusion Rollup uses secp256k1 ECDSA for ordinary user transactions. The rating follows the rule for authorizing transfers on the rollup itself. Ledgers connected through Overledger keep their own signing rules.

## Approach

Adding a native signing scheme requires a rollup upgrade. Approved users can deploy contracts with their own signature checks. Quant Connect checks user identity, and the firewall controls access to rollup contracts according to their visibility and permissions.

## Why This Level

The None rule fits one fixed native scheme and no official migration plan for Fusion. The strongest case for Level 3 is that Fusion builds on OP Stack technology and could adopt the OP Labs migration plan. That proposal covers participating chains, and the reviewed Quant sources do not confirm Fusion's participation. Custom wallet contracts still operate under the rollup's access rules, so they do not meet the permissionless Level 1 rule.

## Evidence

> ECDSA on secp256k1

Source: [Overledger Signing Guide](https://docs.overledger.dev/docs/signing), accessed 2026-11-30.

> The Overledger Gateway normalises a few common operations (balance, transfer, history) but signing rules remain native to each DLT.

Source: [Overledger Signing Guide](https://docs.overledger.dev/docs/signing), accessed 2026-11-30.

> complete identity verification (KYC) and access Fusion directly.

Source: [Quant Fusion Public Access Announcement](https://quant.network/news/quant-fusion-mainnet-is-now-open-for-public-access/), accessed 2026-11-30.

## Sources

- [Quant Fusion Infrastructure Use Case](https://quant.network/use-cases/why-institutions-need-layer-2-5-and-why-we-built-it/): Quant describes QNT's intended staking role in Fusion.
- [Fusion Rollup Mainnet Announcement](https://quant.network/news/a-new-category-of-infrastructure-the-fusion-rollup-is-live-on-mainnet/): Quant describes the rollup and its relationship to connected ledgers.
- [Quant Fusion Public Access Announcement](https://quant.network/news/quant-fusion-mainnet-is-now-open-for-public-access/): Quant describes identity checks and how users access the rollup and hold assets.
- [Overledger Signing Guide](https://docs.overledger.dev/docs/signing): The guide identifies secp256k1 ECDSA for Fusion Rollup and separates each ledger's signing rules.
- [Fusion Rollup Guide](https://docs.overledger.dev/docs/fusion-rollup): The guide describes the execution engine and how to deploy EVM contracts.
- [Overledger Firewall Guide](https://docs.overledger.dev/docs/overledger-firewall): The guide explains visibility rules, permissions, and changes to standard OP Stack behavior.
- [OP Labs Post-Quantum Roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain): OP Labs describes the migration proposed for participating OP Stack chains.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo measures the gas cost of one Solidity signature check.

## Watch List

- [Overledger Signing Guide](https://docs.overledger.dev/docs/signing): Check the Fusion Rollup entry for new native key types and wallet instructions.
- [Overledger Changelog](https://docs.overledger.dev/changelog): Check documentation release notes for changes to Fusion's transaction formats or signing rules.
- [Overledger Firewall Guide](https://docs.overledger.dev/docs/overledger-firewall): Compare contract deployment and access rules for changes to who can use a custom verifier.
- [Quant News](https://quant.network/news/): Search Fusion release announcements for an explicit user-signing migration.

## Open Questions

- Will Quant publish a Fusion-specific signing migration or adopt the OP Labs plan?
