# Monero

## Rated Path

The rated path is an ordinary base-layer XMR spend. CLSAG ring signatures authorize the inputs and hide which outputs are spent. Historical validation exceptions do not give users an alternative signer for new spends.

## Approach

Monero changed its native spend rule from MLSAG to CLSAG in a network upgrade. FCMP++ replaces the ring-based proof with separate membership, spend authorization, and linkability checks. The proposed authorization still uses elliptic curves. The Research Lab is studying post-quantum replacements, and a Carrot design outlines recovery for eligible outputs.

## Why This Level

Level 3 applies. The first rule that needs a new design is input authorization: live nodes require a CLSAG ring proof for ordinary inputs, and FCMP++ replaces that proof and its link to the double-spend check. The MLSAG-to-CLSAG upgrade changed the RingCT proof type and the input proof the node requires. It did not add a key type to a shared authorization rule. The separate authorization check in the FCMP++ design is the strongest case for Level 2, but that check is not part of the live CLSAG path.

## Evidence

> Network upgrades are technically hard forks and require all participants in the Monero network to update their software.

Source: [Monero CLSAG Upgrade Announcement](https://www.getmonero.org/2020/08/18/network-upgrade-october-2020.html), accessed 2026-11-30.

> "FCMPs+SA+L", later shortened to simply "FCMP++s", independently adds "Spend Authorization + Linkability", removing the dependency of Seraphis.

Source: [Full-Chain Membership Proofs Development](https://www.getmonero.org/2024/04/27/fcmps.html), accessed 2026-11-30.

> Despite this, it still relies on classical elliptical-curve signatures for spend-authorisation.

Source: [Monero Research Lab Signature Discussion](https://github.com/monero-project/research-lab/issues/159), accessed 2026-11-30.

> from v14, allow only CLSAGs

Source: [Monero v0.18.5.0 Consensus Code](https://github.com/monero-project/monero/blob/v0.18.5.0/src/cryptonote_core/blockchain.cpp), accessed 2026-11-30.

## Sources

- [Monero CLSAG Upgrade Announcement](https://www.getmonero.org/2020/08/18/network-upgrade-october-2020.html): Records the hard fork that introduced CLSAG.
- [Monero v0.18.5.0 Consensus Code](https://github.com/monero-project/monero/blob/v0.18.5.0/src/cryptonote_core/blockchain.cpp): Gives the accepted transaction types and the legacy exceptions.
- [Full-Chain Membership Proofs Development](https://www.getmonero.org/2024/04/27/fcmps.html): Explains how membership and spend authorization are separated.
- [FCMP++ Paper](https://github.com/kayabaNerve/fcmp-plus-plus-paper): Specifies the membership, authorization, and linkability design.
- [FCMP++ and Carrot Stressnet Release](https://github.com/seraphis-migration/monero/releases/tag/v0.19.0.0-beta.3.1): Records testing of the replacement spend rules on a forked test network.
- [Monero Research Lab Signature Discussion](https://github.com/monero-project/research-lab/issues/159): Explains the requirements for a later post-quantum signer.
- [Carrot and FCMP++ Recovery Design](https://gist.github.com/jeffro256/146bfd5306ea3a8a2a0ea4d660cd2243): Outlines a migration for eligible Carrot-derived outputs.
- [Carrot Staging Key Binding](https://github.com/seraphis-migration/monero/pull/456): Records a key binding change to Carrot, not a replacement signature.
- [First CLSAG Transfer](https://xmrchain.net/tx/d36d1d00554cd1211dfdc7dc546074561c27840221863fcbeaf1306393b8801a): v14 activated at block 2,210,720 on October 18, 2020, and from then only CLSAG can spend ordinary inputs. Two MLSAG transactions in that block are allowed by hash. This transfer is the first CLSAG one, and it paid 0.00001323 XMR from its input. v16 later allowed only type 6, which is CLSAG with Bulletproofs+.
- Mature Usage Count (December 5, 2026): Block headers from two public nodes, which matched on 177,000 shared heights, give 2,216,478 to 4,402,985 non-coinbase transactions in each quarter from 2023 Q4 to 2026 Q3, with transactions on every day. A sample of 60 blocks per quarter decoded all 28,643 transactions as version 2, type 6. Each quarter's sample alone has 1,652 to 3,961 CLSAG transfers, which meets the bar. Consensus still accepts version 1 spends of old unmixable outputs, but none appeared in the sample.

## Watch List

- [Monero Releases](https://github.com/monero-project/monero/releases): Look for a mainnet fork height and mandatory spend rules.
- [Monero Research Lab Issues](https://github.com/monero-project/research-lab/issues): Look for signer selection, key rerandomization, and migration designs.
- [FCMP++ and Carrot Releases](https://github.com/seraphis-migration/monero/releases): Look for stressnet rule changes and wallet tests.
- [Monero Development Blog](https://www.getmonero.org/blog/): Look for fork announcements, audit reports, and wallet migration guidance.

## Open Questions

- What rule and fork conditions will activate FCMP++ on mainnet, and which old outputs will it accept?
- Which post-quantum construction can meet the privacy and threshold-signing requirements? How would outputs outside the Carrot recovery design migrate?
