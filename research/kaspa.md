# Kaspa

## Rated Path

Standard Kaspa outputs hold native KAS. The address type selects a Schnorr or ECDSA spend check, both on secp256k1. This rates direct spending of KAS, not the keys that nodes use to communicate.

## Approach

A new built-in signature check would need a consensus upgrade. Users would then choose an address or script that uses it. Toccata also lets users lock individual outputs to custom scripts without adding an opcode for each scheme. A draft wallet convention hides a Schnorr public key until spending but does not replace Schnorr.

## Why This Level

Level 2 fits the standard spend path: users choose between two built-in schemes, and adding another built-in verifier needs an upgrade. The strongest case for Level 1 is the script-hash path. An XMSS covenant spent KAS on mainnet without a new verifier opcode. A testnet SLH-DSA spend was about 97 KB, compared with 316 bytes in KIP 13's ordinary transfer example. The proof opcode offers another route: a script can check a proof of signature verification instead of running the verifier itself. One mainnet STARK demonstration used almost all of the transaction's mass limit. The node project advises against the legacy STARK verifier for new deployments. A separate Groth16 proof demonstration shows general proof checking, without establishing practical costs for custom signatures.

## Evidence

> Creates a new script to pay a transaction output to a 33-byte ECDSA pubkey.

Source: [Rusty Kaspa Standard Scripts](https://raw.githubusercontent.com/kaspanet/rusty-kaspa/v2.0.0/crypto/txscript/src/standard.rs), accessed 2026-11-30.

> This proposal requires a hard fork, as it introduces new opcodes to the scripting language.

Source: [KIP 17: Covenants and Improved Scripting Capabilities](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0017.md), accessed 2026-11-30.

> This KIP defines a Pay-to-Public-Key-Hash (P2PKH) wallet convention using Pay-to-Script-Hash (P2SH), keeping the public key hidden until spending.

Source: [Draft KIP 22: Pay-to-Public-Key-Hash via P2SH](https://raw.githubusercontent.com/kaspanet/kips/kip22/kip-0022.md), accessed 2026-11-30.

## Sources

- [Rusty Kaspa Standard Scripts](https://raw.githubusercontent.com/kaspanet/rusty-kaspa/v2.0.0/crypto/txscript/src/standard.rs): Maps address types to the built-in signature checks or a script hash.
- [Kaspa Reference Wallet](https://raw.githubusercontent.com/kaspanet/kaspad/c93100cc/cmd/kaspawallet/config.go): Exposes an ECDSA wallet option.
- [Kaspa Developments](https://kaspa.org/developments): Records Toccata activation and describes programmable outputs.
- [Kaspa Improvement Proposals](https://github.com/kaspanet/kips): Indexes protocol changes.
- [KIP 17](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0017.md): Defines the expanded script engine and its limits.
- [KIP 16](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0016.md): Defines proof verification for computations that do not fit in a script.
- [Rusty Kaspa Pull Request 1176](https://github.com/kaspanet/rusty-kaspa/pull/1176): Explains why the legacy STARK verifier is not suitable for new deployments.
- [Draft KIP 22](https://raw.githubusercontent.com/kaspanet/kips/kip22/kip-0022.md): Specifies hidden-key addresses that keep the existing Schnorr check.
- [XMSS Covenant Mainnet Proofs](https://raw.githubusercontent.com/mrzeku2000XTTT/kaspa-xmss-covenants/main/docs/MAINNET_PROOFS.md): Lists experimental mainnet spends and their costs.
- [Kaspa Mainnet Transaction Record](https://api.kaspa.org/transactions/e073e9a12dcd1236f42f2473aee969c957b001fdff53ce0730fd6f83923964ec): Confirms acceptance and reports mass for an XMSS payout.
- [Kaspa Post-Quantum Vault Prototype](https://github.com/aglov413/kaspa-pqv): Reports SLH-DSA and LMS testnet spends and their sizes.
- [KIP 13](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0013.md): Gives an ordinary transfer size and describes transaction mass.

## Watch List

- [Kaspa Improvement Proposals](https://github.com/kaspanet/kips/pulls): Check pull requests for new signature checks, script limits, and migration designs.
- [Rusty Kaspa Releases](https://github.com/kaspanet/rusty-kaspa/releases.atom): Check the release feed for new verifiers and mainnet activation rules.
- [Kaspa Research Forum](https://research.kas.pa/latest.rss): Check the feed for spend benchmarks, audits, and wallet proposals.
- [Kaspa Post-Quantum Vault Prototype](https://github.com/aglov413/kaspa-pqv): Check repository updates for audits and mainnet spend records.

## Open Questions

- Can users spend from audited custom locks at practical cost across several signature families and ordinary payment sizes?
- Will Kaspa adopt a standard wallet format for custom locks or a protocol plan for moving existing funds?
