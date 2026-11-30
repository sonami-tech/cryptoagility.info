# BitTorrent Chain

## Rated Path

The BitTorrent Chain execution client uses secp256k1 ECDSA to recover the sender of an ordinary transaction. This is the native signing path for transfers on BitTorrent Chain. The Delivery Chain handles consensus and checkpoints. Bridge operations are a separate path for cross-chain transfers.

## Approach

Adding a native scheme requires an upgrade to the transaction rules. The execution layer supports EVM contracts, so a separate contract wallet can apply a Solidity verifier to its own funds. A benchmark for a single P-256 check measures only one part of that wallet's cost.

## Why This Level

The None rule fits one fixed native scheme and no official migration plan. The strongest case for Level 3 is that the white paper describes a roadmap for protocol upgrades. Its upgrade topics do not specify a migration for the user transaction signing rule.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [BitTorrent Chain Transaction Signer](https://raw.githubusercontent.com/bttcprotocol/bttc/master/core/types/transaction_signing.go), accessed 2026-11-30.

> The sidechain VM is EVM-compatible.

Source: [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer), accessed 2026-11-30.

## Sources

- [BTTC Mainnet and BTT Redenomination](https://bttc.zendesk.com/hc/en-us/articles/4409343014937-Launch-of-BTTC-Mainnet-and-BTT-Redenomination-Plan): BitTorrent identifies BTT as the gas token for the execution chain.
- [BitTorrent Chain Explorer](https://bttcscan.com/): The explorer identifies mainnet execution blocks and transactions.
- [BitTorrent Bridge Notice](https://x.com/BitTorrent/status/2065370911893598639): BitTorrent distinguishes its bridge service from chain execution.
- [BitTorrent Chain Transaction Signer](https://raw.githubusercontent.com/bttcprotocol/bttc/master/core/types/transaction_signing.go): The client shows how the protocol recovers transaction senders.
- [BitTorrent White Paper](https://www.bittorrent.com/btt/btt-docs/BitTorrent_(BTT)_White_Paper_2026_Oct_EN.pdf): The architecture and roadmap sections separate transaction execution, checkpoints, bridging, and protocol upgrades.
- [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer): The validator guide describes the EVM execution layer.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports the gas cost of its Solidity signature check.

## Watch List

- [BitTorrent Chain Client Releases](https://github.com/bttcprotocol/bttc/releases): Read fork notes and compare tagged signer code for new transaction rules.
- [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer): Check for new verification functions or supported wallet formats.
- [BitTorrent Chain Announcements](https://bttc.zendesk.com/hc/en-us): Search announcements for signing upgrades that apply to execution accounts.
- [BitTorrent White Paper](https://www.bittorrent.com/btt/btt-docs/BitTorrent_(BTT)_White_Paper_2026_Oct_EN.pdf): Compare the roadmap with later editions for a user-key migration.

## Open Questions

- Is there a documented mainnet wallet that uses a custom signature verifier to secure funds, with a measured cost for a complete transfer?
