# Zcash

## Rated Path

The rating covers how users spend ZEC from transparent outputs and shielded pools. Standard transparent signature checks use ECDSA. Sapling uses RedJubjub. Ironwood and legacy Orchard spends use RedPallas. Ironwood accepts new Orchard-protocol payments. The original Orchard pool allows withdrawals and blocks payments to other addresses.

## Approach

A network upgrade can add a verifier and a new output type or pool. Wallets opt in by using the corresponding receiver. A Unified Address can contain several receiver types, and the sending wallet selects a supported type. The Zakura proposal uses SLH-DSA for dedicated transparent outputs. Ironwood prepares shielded notes for later recovery without changing their ordinary spend signature.

## Why This Level

Level 2 applies because nodes enforce distinct signature schemes, users can select supported spend paths through their receivers, and new native schemes need a network upgrade. The strongest case for Level 3 is that a user cannot swap the signer in place within an existing pool. That limitation does not remove the distinct choices across the protocol. Unified Addresses help wallets select a path but do not let users install a verifier.

## Evidence

> Unified Addresses specify multiple methods for payment to a Recipient's wallet. The Sender's wallet can then non-interactively select the method of payment.

Source: [ZIP 316](https://zips.z.cash/zip-0316#overview), accessed 2026-11-30.

> It does not by itself make the protocol secure against quantum adversaries, but is intended to support a smoother transition to future versions of Zcash designed to be so.

Source: [ZIP 2005](https://zips.z.cash/zip-2005#abstract), accessed 2026-11-30.

> Add post-quantum transparent opcodes, to add 128 bit and 192 bit secure SPHINCs variants

Source: [NU8 Upgrade Discussion](https://forum.zcashcommunity.com/t/vision-for-january-2027/59124), accessed 2026-11-30.

> The *Ironwood pool* is created at NU6.3 activation; from that point onward, every *Ironwood-pool* output note uses the quantum-recoverable note plaintext format (lead byte `0x03`) defined in ZIP 2005.

Source: [ZIP 258](https://zips.z.cash/zip-0258#zip2005activation), accessed 2026-11-30.

## Sources

- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf): Specifies transparent and shielded spend authorization rules.
- [ZIP 316](https://zips.z.cash/zip-0316): Defines Unified Addresses, receiver types, and wallet selection.
- [Zingo Mobile Documentation](https://raw.githubusercontent.com/zingolabs/zingo-mobile/dev/README.md): Shows how a wallet offers different receiver types and migration to Ironwood.
- [Shielded Labs Ironwood Overview](https://shieldedlabs.net/ironwood/): Records the activation and explains the Orchard withdrawal rules.
- [ZIP 258](https://zips.z.cash/zip-0258): Specifies activation of the Ironwood pool and its recoverable note format.
- [ZIP 2005](https://zips.z.cash/zip-2005): Defines the deployed note format that prepares for a separate recovery protocol.
- [NU8 Upgrade Discussion](https://forum.zcashcommunity.com/t/vision-for-january-2027/59124): Proposes post-quantum transparent signature opcodes.
- [Zakura Transparent Output Prototype](https://github.com/zakura-core/common/pull/724): Defines dedicated outputs and an SLH-DSA signature format without activating a consensus change.
- [Zakura Wallet Spend Prototype](https://github.com/zakura-core/wallet-libraries/pull/395): Reports funding, spending, and restoring the proposed outputs on a development branch.
- [Zakura Transparent Wallet Design](https://zakura.com/engineering/transparent-pir-rotating-addresses/): Discusses a possible one-time signing option for transparent wallets.

## Watch List

- [Zcash Improvement Proposals](https://github.com/zcash/zips/pulls): Look for formal SLH-DSA and Ironwood recovery specifications.
- [Zebra Releases](https://github.com/ZcashFoundation/zebra/releases): Check for deployment parameters and new consensus verifiers.
- [Zakura Consensus Pull Requests](https://github.com/zakura-core/common/pulls): Watch for receiver formats, verifier review, and consensus integration.
- [Zakura Wallet Pull Requests](https://github.com/zakura-core/wallet-libraries/pulls): Look for wallet interoperability and spend tests for the proposed outputs.
- [Zcash Governance Forum](https://forum.zcashcommunity.com/c/governance/25): Look for decisions on upgrade scope and activation.

## Open Questions

- Progress conflict: NU6.3 deployed ZIP 2005 on mainnet. Its recoverable Ironwood notes meet the Partially Live rule because they are a deployed step in the post-quantum roadmap. Recovery itself needs a separate upgrade. When will that upgrade specify the new spend rule?
- Which SLH-DSA variants will the consensus proposal specify? How will wallets identify and redeem recoverable Ironwood notes?
