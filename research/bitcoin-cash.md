# Bitcoin Cash

## Rated Path

The rated path is an ordinary Bitcoin Cash output locked to a public-key hash. The spend must reveal the matching key and pass `OP_CHECKSIG`. The signed transaction pays the fee from its inputs. It does not need a separate fee payer.

## Approach

Bitcoin Cash added Schnorr to the existing signature checks. Schnorr uses the same secp256k1 public keys as ECDSA, so that upgrade did not create a Schnorr-only output. CHIP-2026-06 proposes a type byte that selects the verifier for a new key. The ordinary output still commits to the hash of the complete key, including that byte, so a legacy signature alone cannot spend an output locked to a post-quantum key. The proposal reuses the existing transaction format and fee rules.

## Why This Level

Level 3 fits because the standing CHIP process has six months from lock-in to mainnet activation. A faster release would need an exception to that process. The signature draft mentions early activation, but does not name an established way to skip the lock-in window.

The strongest case for Level 2 is the technical design. The first rule to change is how `OP_CHECKSIG` selects a verifier from the key bytes, not how the output commits to the key or how a spend pays its fee. The draft and prototype show that the scheme itself is a plug-in. The activation delay is what keeps it at Level 3. Quantumroot shows feasibility for one-time signatures on Chipnet. Whether other representative verifiers fit Script limits at practical cost remains open.

## Evidence

> Upon activation, all 64-byte signatures passed to OP_CHECKDATASIG/VERIFY will be processed as Schnorr signatures, and all 65-byte signatures passed to OP_CHECKSIG/VERIFY will be processed as Schnorr signatures.

Source: [Bitcoin Cash Schnorr Upgrade Specification](https://upgradespecs.bitcoincashnode.org/2019-05-15-schnorr/), accessed 2026-11-30.

> Bitcoin Cash secures funds with ECDSA/Schnorr signatures over the secp256k1 curve.

Source: [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md), accessed 2026-11-30.

> Adding a scheme is and will remain a consensus change; each new scheme needs its own upgrade and a case for it.

Source: [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md), accessed 2026-11-30.

> No new address type or output type is introduced.

Source: [Post-Quantum and Hybrid Signatures Draft](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md), accessed 2026-11-30.

> It also provides a six-month deployment period from lock-in to network-wide activation

Source: [Cash Improvement Proposal Process](https://gitlab.com/im_uname/cash-improvement-proposals/-/raw/b9214b19/CHIPs.md), accessed 2026-11-30.

> Activation follows the established BCH pattern.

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
- [Cash Improvement Proposal Process](https://gitlab.com/im_uname/cash-improvement-proposals/-/raw/b9214b19/CHIPs.md): Defines the November lock-in and May activation in the standing process.
- [Post-Quantum and Hybrid Signatures Draft, Deployment](https://gitlab.com/mainnet-pat/chip-2026-06-generic-sigs/-/raw/master/README.md#deployment): Specifies the normal activation method and mentions a possible off-cycle release.
- Schnorr Ruling (December 5, 2026): Schnorr uses the same secp256k1 keys and outputs as ECDSA, so an ECDSA signature can still spend any output that Schnorr can spend. Under the distinct-scheme ruling in `precedents.md`, Schnorr is not a finished addition.

## Watch List

- [Bitcoin Cash Research Consensus Forum](https://bitcoincashresearch.org/c/consensus/6): Look for registry revisions, stakeholder support, and proposed activation rules.
- [Bitcoin Cash Node Releases](https://gitlab.com/bitcoin-cash-node/bitcoin-cash-node/-/releases): Look for a consensus implementation and network activation parameters.
- [Bitcoin Cash Upgrade Specifications](https://upgradespecs.bitcoincashnode.org/): Check which proposals are included in each network upgrade.
- [Quantumroot Repository](https://github.com/bitjson/quantumroot): Look for mainnet examples, wallet integration, and cost measurements.

## Open Questions

- Which registry entries and validation costs will the network accept first?
- Can a reusable, user-supplied verifier fit within Script limits at practical cost?
