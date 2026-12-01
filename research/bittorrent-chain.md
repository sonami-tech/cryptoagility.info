# BitTorrent Chain

## Rated Path

The rated path is a native BTT transfer on the execution chain. The client recovers the sender from a secp256k1 ECDSA signature and charges that sender for gas. Delivery Chain checkpoints and bridge signatures are out of scope.

## Approach

A new native scheme would need to change sender recovery. Contracts can apply a custom verifier to funds they hold, but they do not change how the execution client identifies the sender that pays for gas.

## Why This Level

None fits. The first rule that would need a new design is sender recovery, and the public white paper and client releases show no plan, work, or official discussion about adding another scheme to it. The strongest case for Level 3 is the white paper’s process for protocol upgrades, but it does not propose a new native signing rule.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [BitTorrent Chain Transaction Signer](https://raw.githubusercontent.com/bttcprotocol/bttc/master/core/types/transaction_signing.go), accessed 2026-11-30.

> The sidechain VM is EVM-compatible.

Source: [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer), accessed 2026-11-30.

> st.state.SubBalance(st.msg.From(), mgval)

Source: [BitTorrent Chain Gas Debit Code](https://raw.githubusercontent.com/bttcprotocol/bttc/d7cf007ce7983cffbf1f4a1ff55637b4860ae630/core/state_transition.go#L192-L211), accessed 2026-11-30.

## Sources

- [BTTC Mainnet and BTT Redenomination](https://bttc.zendesk.com/hc/en-us/articles/4409343014937-Launch-of-BTTC-Mainnet-and-BTT-Redenomination-Plan): BitTorrent identifies BTT as the gas token for the execution chain.
- [BitTorrent Chain Explorer](https://bttcscan.com/): The explorer identifies mainnet execution blocks and transactions.
- [BitTorrent Bridge Notice](https://x.com/BitTorrent/status/2065370911893598639): BitTorrent distinguishes its bridge service from chain execution.
- [BitTorrent Chain Transaction Signer](https://raw.githubusercontent.com/bttcprotocol/bttc/master/core/types/transaction_signing.go): The client shows how the protocol recovers transaction senders.
- [BitTorrent White Paper](https://www.bittorrent.com/btt/btt-docs/BitTorrent_(BTT)_White_Paper_2026_Oct_EN.pdf): The architecture and roadmap sections separate transaction execution, checkpoints, bridging, and protocol upgrades.
- [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer): The validator guide describes the EVM execution layer.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports the gas cost of its Solidity signature check.
- [BitTorrent Chain Gas Debit Code](https://raw.githubusercontent.com/bttcprotocol/bttc/d7cf007ce7983cffbf1f4a1ff55637b4860ae630/core/state_transition.go): Debits gas from the transaction sender.

## Watch List

- [BitTorrent Chain Client Releases](https://github.com/bttcprotocol/bttc/releases): Read fork notes and compare tagged signer code for new transaction rules.
- [BTTC Execution Layer Guide](https://doc.bt.io/docs/validator/core-components/bttc-layer): Check for new verification functions or supported wallet formats.
- [BitTorrent Chain Announcements](https://bttc.zendesk.com/hc/en-us): Search announcements for signing upgrades that apply to execution accounts.
- [BitTorrent White Paper](https://www.bittorrent.com/btt/btt-docs/BitTorrent_(BTT)_White_Paper_2026_Oct_EN.pdf): Compare the roadmap with later editions for a user-key migration.

## Open Questions

- Is there a documented mainnet wallet that uses a custom signature verifier to secure funds, with a measured cost for a complete transfer?
