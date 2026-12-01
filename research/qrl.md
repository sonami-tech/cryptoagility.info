# QRL

## Rated Path

The rated path is an ordinary transfer from a QRL 1.x mainnet account. XMSS authorizes the transfer and tracks which one-time signing keys have been used. The migration claim is not an ordinary transfer.

## Approach

The QRL 2.0 design stops the legacy chain at a balance snapshot and funds a redemption contract at genesis on the replacement chain. An XMSS claim binds the legacy balance to a chosen recipient. Ordinary transactions on the new chain use ML-DSA-87. The roadmap lists SLH-DSA integration after launch.

## Why This Level

Level 3 applies. The first rule that needs a new design is ordinary spend authorization. The published path replaces XMSS transactions with ML-DSA-87 transactions on a new chain and creates balances there through a snapshot and claim. The best case for Level 2 is the reserved address scheme field and the XMSS verifier on QRL 2.0. Neither shows a plug-in for ordinary spends: the verifier only authorizes redemption of a legacy balance.

## Evidence

> QRL uses an extensible stateful asymmetrical hypertree signature scheme composed of chained XMSS trees.

Source: [QRL Mainnet Address Scheme](https://docs.theqrl.org/build/address/address-scheme/), accessed 2026-11-30.

> The legacy chain must stop at this snapshot; the contract does not synchronize later legacy transactions.

Source: [QRL Legacy Balance Redemption Design](https://raw.githubusercontent.com/theQRL/go-qrl/main/migration/README.md), accessed 2026-11-30.

> QRL 2.0 supersedes QRL 1.x, the project’s original proof-of-work network, which did not support smart contracts.

Source: [QRL Testnet V2 Launch](https://www.theqrl.org/press/qrl-launches-testnet-v2-for-its-postquantum-evmfriendly-blockchain/), accessed 2026-11-30.

> Any funded ML-DSA-87 account or relayer may submit it.

Source: [QRL Legacy Balance Redemption Design](https://raw.githubusercontent.com/theQRL/go-qrl/main/migration/README.md), accessed 2026-11-30.

## Sources

- [QRL Mainnet Address Scheme](https://docs.theqrl.org/build/address/address-scheme/): Specifies XMSS and reserves identifiers for future schemes.
- [QRL Mainnet Launch Retrospective](https://www.theqrl.org/blog/10-years-of-postquantum-digital-asset-security/): Records the launch of the XMSS-based chain.
- [QRL Testnet V2 Launch](https://www.theqrl.org/press/qrl-launches-testnet-v2-for-its-postquantum-evmfriendly-blockchain/): Describes the replacement chain and the contract-based migration.
- [QRL Roadmap](https://www.theqrl.org/roadmap/): Specifies ML-DSA-87 accounts and places SLH-DSA after launch.
- [QRL Core Development Update](https://www.theqrl.org/weekly/2026-november-27/): Records testing of the migration from QRL 1.x to QRL 2.0.
- [QRL Legacy Balance Redemption Design](https://raw.githubusercontent.com/theQRL/go-qrl/main/migration/README.md): Specifies the snapshot, XMSS claims, and ML-DSA-87 wallet destination.

## Watch List

- [QRL Roadmap](https://www.theqrl.org/roadmap/): Look for launch requirements and a specification for SLH-DSA accounts.
- [QRL Weekly Updates](https://www.theqrl.org/weekly/): Look for snapshot rehearsals, claim coverage, and launch announcements.
- [QRL Node Releases](https://github.com/theQRL/go-qrl/releases): Check for migration support and a second scheme for ordinary transfers.
- [QRL Migration Code](https://github.com/theQRL/go-qrl/tree/main/migration): Compare changes to claim rules, supported balance types, and recovery cases.

## Open Questions

- How will the final migration handle multisignature balances, delegated signing keys, tokens, and wallets with no unused XMSS signing keys?
- Will SLH-DSA be an opt-in native transaction signer or only an option for contracts or tools?
