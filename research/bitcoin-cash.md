# Bitcoin Cash

## Rated Path

Base-layer scripts control Bitcoin Cash outputs. Standard signature checks accept ECDSA or Schnorr over secp256k1. This rating covers the rules that nodes enforce when users spend those outputs.

## Approach

The network added Schnorr by changing existing signature checks. A later upgrade extended it to multisignature spends. The proposed registry also reuses existing checks: a type byte in the public key selects the verifier. A hybrid key requires both signatures to pass. The authors propose starting with SLH-DSA and hybrid signatures. Adding the registry or a later scheme requires a network upgrade.

## Why This Level

Level 2 applies because the protocol accepts more than one scheme and users can choose which one to use. A shared curve does not make ECDSA and Schnorr one scheme. The strongest case for Level 1 is the Quantumroot vault. Its one-time hash signatures can control funds through Script, but one construction does not show that users can deploy arbitrary verifiers within practical Script limits.

## Evidence

> Upon activation, all 64-byte signatures passed to OP_CHECKDATASIG/VERIFY will be processed as Schnorr signatures, and all 65-byte signatures passed to OP_CHECKSIG/VERIFY will be processed as Schnorr signatures.

Source: [Bitcoin Cash Schnorr Upgrade Specification](https://upgradespecs.bitcoincashnode.org/2019-05-15-schnorr/), accessed 2026-11-30.

> Bitcoin Cash secures funds with ECDSA/Schnorr signatures over the secp256k1 curve.

Source: [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md), accessed 2026-11-30.

> Adding a scheme is and will remain a consensus change; each new scheme needs its own upgrade and a case for it.

Source: [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md), accessed 2026-11-30.

## Sources

- [Bitcoin Cash Schnorr Upgrade Specification](https://upgradespecs.bitcoincashnode.org/2019-05-15-schnorr/): Defines how single-signature checks distinguish Schnorr from ECDSA.
- [Bitcoin Cash Node Upgrade Index](https://docs.bitcoincashnode.org/doc/bch-upgrades/): Records the single-signature and multisignature Schnorr upgrades.
- [Signature Registry Review Thread](https://bitcoincashresearch.org/t/chip-2026-06-post-quantum-and-hybrid-signatures/1864): Records the proposed initial schemes and design review.
- [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md): Defines key types, hybrid checks, upgrade gating, and local network tests.
- [Signature Registry Prototype](https://gitlab.com/mainnet-pat/bitcoin-cash-node/-/raw/generic_sig/src/script/sigschemes.cpp): Implements verifier selection for the draft registry.
- [Bitcoin Cash Node Faster Blocks Commitment](https://bitcoincashnode.org/en/newsroom/2026-11-14_opinion_on_faster_blocktime): Records a separate upgrade commitment and does not commit to the signature registry.
- [Quantumroot Vault Design](https://bitcoincashresearch.org/t/quantumroot-quantum-secure-vaults-for-bitcoin-cash/1663): Describes the one-time signatures and estimates spend size.
- [Quantumroot Repository](https://github.com/bitjson/quantumroot): Provides the vault template and example transactions.
- [Quantumroot Chipnet Report](https://blog.bitjson.com/quantumroot-on-chipnet/): Records test spends and gives their standard Schnorr comparison.
- [Layla Upgrade Specification](https://upgradespecs.bitcoincashnode.org/2026-05-15-upgrade/): Lists the activated Script features used by the vault design.
- [OPTN Wallet Quantumroot Tooling](https://github.com/OPTNLabs/OPTNWallet/pull/58): Distinguishes signing tools from support for spending the vault outputs.

## Watch List

- [Bitcoin Cash Research Consensus Forum](https://bitcoincashresearch.org/c/consensus/6): Look for registry revisions, stakeholder support, and proposed activation rules.
- [Bitcoin Cash Node Releases](https://gitlab.com/bitcoin-cash-node/bitcoin-cash-node/-/releases): Look for a consensus implementation and network activation parameters.
- [Bitcoin Cash Upgrade Specifications](https://upgradespecs.bitcoincashnode.org/): Check which proposals are included in each network upgrade.
- [Quantumroot Repository](https://github.com/bitjson/quantumroot): Look for mainnet examples, wallet integration, and cost measurements.

## Open Questions

- Which registry entries and validation costs will the network accept first?
- Can a reusable, user-supplied verifier fit within Script limits at practical cost?
