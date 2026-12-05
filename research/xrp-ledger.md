# XRP Ledger

## Rated Path

The rated path is a mainnet Payment that spends XRP and pays the fee from the sending account. The ledger checks the signing key against the account’s master key, regular key, or signer list. Sidechains and escrow release conditions are separate.

## Approach

The draft `Quantum` amendment adds ML-DSA-44 to the existing signature verifier. The key and signature fit the existing variable-length fields. A user can fund a new address derived from the new master key. To keep an existing address, a user can replace the regular key, disable the classical master key, and remove any signer list that still permits a classical spend.

## Why This Level

Level 2 fits. The draft reuses the rule that checks which key can authorize the same Payment that debits XRP and its fee from the sending account. Section 3.18 keeps the same address derivation and transaction fields, and the standing amendment process activates the new verifier. The strongest case for Level 3 is the much larger key and signature, but the existing encoding already carries both.

## Evidence

> The supported types of key pairs can be used interchangeably throughout the XRP Ledger as master key pairs, regular key pairs, and members of signer lists.

Source: [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys), accessed 2026-11-30.

> You can remove or replace your regular key pair at any time without changing the rest of your account.

Source: [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys), accessed 2026-11-30.

> Amendments must maintain two weeks of support from more than 80% of trusted validators to be enabled.

Source: [Amendments](https://xrpl.org/docs/concepts/networks-and-servers/amendments), accessed 2026-11-30.

> The change is gated by a new amendment, `Quantum`.

Source: [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295), accessed 2026-11-30.

> No codec change is required to carry a dilithium `SigningPubKey` (1312 bytes, 2-byte VL) or `TxnSignature` (up to 2420 bytes, 2-byte VL).

Source: [XRP Ledger Standards Discussion 295, Section 3.18.2](https://github.com/XRPLF/XRPL-Standards/discussions/295#discussion-8555001), accessed 2026-11-30.

> You cannot change or remove the master key pair, but you can disable it.

Source: [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys), accessed 2026-11-30.

> The transaction cost is only debited from the sender's XRP balance when the transaction actually becomes included in a validated ledger.

Source: [Transaction Cost](https://xrpl.org/docs/concepts/transactions/transaction-cost), accessed 2026-11-30.

> Create, replace, or remove a list of signers that can be used to multi-sign a transaction.

Source: [SignerListSet](https://xrpl.org/docs/references/protocol/transactions/types/signerlistset), accessed 2026-11-30.

## Sources
- [SignerListSet](https://xrpl.org/docs/references/protocol/transactions/types/signerlistset): Specifies how to remove an account’s signer list.
- [Cryptographic Keys](https://xrpl.org/docs/concepts/accounts/cryptographic-keys): Lists the native schemes and explains master and regular keys.
- [Amendments](https://xrpl.org/docs/concepts/networks-and-servers/amendments): Defines voting and activation rules.
- [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295): Defines the draft account signing rules and links to implementation branches.
- [Ripple Quantum Readiness Roadmap](https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/): Separates AlphaNet testing from the mainnet migration path.
- [Known Amendments](https://xrpl.org/resources/known-amendments): Lists mainnet amendments and their activation status.
- [XRP Ledger Sidechains](https://xrpl.org/docs/concepts/xrpl-sidechains): Explains how separate chains can use different rules.
- [XLS-0100: Smart Escrows](https://xls.xrpl.org/xls/XLS-0100-smart-escrows.html): Defines conditions for escrow release.
- [Transaction Cost](https://xrpl.org/docs/concepts/transactions/transaction-cost): Explains that the sending account pays the XRP fee.
- [First Ed25519 Payment](https://livenet.xrpl.org/transactions/B8DD1FBC26B5C5CE3FDCF0FA0263689756EE7D2AE8EDBBB36361A65DB1FE8604): On September 25, 2015, an account with an Ed25519 master key sent 2,000,000 XRP and paid a 10,000-drop fee. Rippled 0.28.0 added Ed25519 in April 2015, before amendments existed.
- Mature Usage Sample (December 5, 2026): A sample of 156 ledgers per quarter on 13 days found 1,020 to 9,188 qualifying Ed25519 payments in each quarter from 2023 Q4 to 2026 Q3. Over 97% sent 1,000 drops or less, and the top sender made 4% to 50% of each quarter's sample. Every quarter has qualifying transfers on all 13 sampled days. No sender documents these payments as tests. Under the count-only rule, a sample that meets the bar is enough, so XRP Ledger is Mature.

## Watch List
- [XRP Ledger Standards Discussion 295](https://github.com/XRPLF/XRPL-Standards/discussions/295): Read revisions for changes to key encoding, rotation, or multisigning.
- [XRP Ledger Node Releases](https://github.com/XRPLF/rippled/releases): Check release notes for `Quantum` signing and verification support.
- [Known Amendments](https://xrpl.org/resources/known-amendments): Check for a `Quantum` entry and confirm activation with the mainnet [`feature` API](https://xrpl.org/docs/references/http-websocket-apis/public-api-methods/server-info-methods/feature).
- [Ripple Quantum Readiness Roadmap](https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/): Check roadmap updates for migration guidance and the scope of test deployments.

## Open Questions
- Will wallet tools verify that all classical signing paths are disabled after an account migrates?
