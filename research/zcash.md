# Zcash

## Rated Path

The rated paths are transparent ZEC outputs and shielded notes. Standard transparent signature checks use ECDSA. Sapling uses RedJubjub, and Orchard and Ironwood use RedPallas. In each case the rules for spending the output or note determine which signature is valid.

## Approach

The Zakura prototype adds a transparent output that commits to a spending script and identifies the SLH-DSA scheme in the output. Nodes would check the new output format when it is created. A Unified Address can advertise a receiver for the new output. Ironwood prepares shielded notes for later recovery without changing the ordinary spend signature.

## Why This Level

Level 3 fits. The first rule that needs a new design is how a transparent output commits to its spend condition. Zakura’s prototype adds a new output with its own script commitment and validation rules, not just a key selector. The strongest case for Level 2 is that wallets already choose among receivers and the prototype reuses the fee rule. Neither makes the new commitment or spend rule part of the live protocol.

## Evidence

> Unified Addresses specify multiple methods for payment to a Recipient's wallet. The Sender's wallet can then non-interactively select the method of payment.

Source: [ZIP 316](https://zips.z.cash/zip-0316#overview), accessed 2026-11-30.

> It does not by itself make the protocol secure against quantum adversaries, but is intended to support a smoother transition to future versions of Zcash designed to be so.

Source: [ZIP 2005](https://zips.z.cash/zip-2005#abstract), accessed 2026-11-30.

> Add post-quantum transparent opcodes, to add 128 bit and 192 bit secure SPHINCs variants

Source: [NU8 Upgrade Discussion](https://forum.zcashcommunity.com/t/vision-for-january-2027/59124), accessed 2026-11-30.

> The *Ironwood pool* is created at NU6.3 activation; from that point onward, every *Ironwood-pool* output note uses the quantum-recoverable note plaintext format (lead byte `0x03`) defined in ZIP 2005.

Source: [ZIP 258](https://zips.z.cash/zip-0258#zip2005activation), accessed 2026-11-30.

> a byte naming the output format, a byte naming the signature scheme within it, and a thirty-two-byte commitment to the script that may spend it.

Source: [Zakura Transparent Output Prototype](https://github.com/zakura-core/common/pull/724#issue-6277755031), accessed 2026-11-30.

> Fees use the existing size rule

Source: [Zakura Transparent Output Prototype](https://github.com/zakura-core/common/pull/724#issue-6277755031), accessed 2026-11-30.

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
- [First Sapling Spend](https://mainnet.zcashexplorer.app/transactions/80d6902f0a5ec4d6aa7db2ffddf75f05854d603565f0227ecd7dff58ba5c94cc): In block 419,202 on October 29, 2018, a transaction with no transparent inputs spent one Sapling note with a RedJubjub signature and paid its 0.0001 ZEC fee from the shielded value.
- Mature Usage Count (December 5, 2026): The Blockchair Zcash API counted non-coinbase v5 and v6 transactions with no transparent inputs and at most two transparent outputs. Each quarter from 2023 Q4 to 2026 Q3 has 14,893 to 230,270, or 6.9% to 38.1% of non-coinbase transactions, with at least 100 on 85 or more days. The filter leaves out v4 Sapling transactions, so these are lower bounds. v5 has no Sprout fields ([ZIP 225](https://zips.z.cash/zip-0225)), and v6 carries only transparent, Sapling, Orchard, and Ironwood parts ([ZIP 229](https://zips.z.cash/zip-0229)). Each counted transfer is therefore signed only by Sapling or Orchard-protocol spend signatures. Both were added after launch, so the count needs no split between them.

## Watch List

- [Zcash Improvement Proposals](https://github.com/zcash/zips/pulls): Look for formal SLH-DSA and Ironwood recovery specifications.
- [Zebra Releases](https://github.com/ZcashFoundation/zebra/releases): Check for deployment parameters and new consensus verifiers.
- [Zakura Consensus Pull Requests](https://github.com/zakura-core/common/pulls): Watch for receiver formats, verifier review, and consensus integration.
- [Zakura Wallet Pull Requests](https://github.com/zakura-core/wallet-libraries/pulls): Look for wallet interoperability and spend tests for the proposed outputs.
- [Zcash Governance Forum](https://forum.zcashcommunity.com/c/governance/25): Look for decisions on upgrade scope and activation.

## Open Questions

- When will a recovery proposal specify the new spend rule for the Ironwood notes defined in ZIP 2005?
- Which SLH-DSA variants will the consensus proposal specify? How will wallets identify and redeem recoverable Ironwood notes?
