# Kaspa

## Rated Path

The rated path spends native KAS from pay-to-public-key outputs. The address type selects the Schnorr or ECDSA verifier. Either type can fund a transaction by itself, including its fee.

## Approach

The pre-mainnet ECDSA addition put a new verifier and key encoding into the existing pay-to-public-key script. The client still assigns both key types the same script version. Kaspa uses a common activation rule for upgrades. Crescendo and Toccata each activated when the chain reached a set DAA score. A draft wallet convention hides a Schnorr public key until spending but does not replace Schnorr.

## Why This Level

Level 2 reuses the output's public-key-plus-signature-check rule and the fee rule that subtracts outputs from inputs. The ECDSA patch and current node code show that a second scheme fits this model without a separate fee payer or a Schnorr fallback. The strongest case for Level 1 is the script-hash path. An experimental XMSS spend reached mainnet, but a testnet SLH-DSA spend was about 97 KB versus 316 bytes for a typical transfer in KIP 13. The proof opcode is another option. Full fees and inclusion under heavy demand remain open across representative schemes.

## Evidence

> Creates a new script to pay a transaction output to a 33-byte ECDSA pubkey.

Source: [Rusty Kaspa Standard Scripts](https://raw.githubusercontent.com/kaspanet/rusty-kaspa/v2.0.0/crypto/txscript/src/standard.rs), accessed 2026-11-30.

> This proposal requires a hard fork, as it introduces new opcodes to the scripting language.

Source: [KIP 17: Covenants and Improved Scripting Capabilities](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0017.md), accessed 2026-11-30.

> This KIP defines a Pay-to-Public-Key-Hash (P2PKH) wallet convention using Pay-to-Script-Hash (P2SH), keeping the public key hidden until spending.

Source: [Draft KIP 22: Pay-to-Public-Key-Hash via P2SH](https://raw.githubusercontent.com/kaspanet/kips/kip22/kip-0022.md), accessed 2026-11-30.

> Add ECDSA support (#1657)

Source: [Kaspad Changelog](https://github.com/kaspanet/kaspad/blob/765dd170e4d5e2a589663d642d159353d06eaa05/changelog.txt), accessed 2026-11-30.

> `ScriptClass::PubKeyECDSA => MAX_SCRIPT_PUBLIC_KEY_VERSION,`

Source: [Rusty Kaspa Script Classes](https://github.com/kaspanet/rusty-kaspa/blob/v2.0.0/crypto/txscript/src/script_class.rs#L93-L98), accessed 2026-11-30.

> `let fee = total_in - total_out;`

Source: [Rusty Kaspa Fee Rule](https://raw.githubusercontent.com/kaspanet/rusty-kaspa/v2.0.0/consensus/src/processes/transaction_validator/tx_validation_in_utxo_context.rs), accessed 2026-11-30.

> `current_daa_score >= self.0`

Source: [Rusty Kaspa Activation Rule](https://github.com/kaspanet/rusty-kaspa/blob/v2.0.0/consensus/core/src/config/params.rs), accessed 2026-11-30.

> 316 bytes

Source: [KIP 13: Transaction Mass](https://raw.githubusercontent.com/kaspanet/kips/master/kip-0013.md), accessed 2026-11-30.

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
- [Kaspad Changelog](https://github.com/kaspanet/kaspad/blob/765dd170e4d5e2a589663d642d159353d06eaa05/changelog.txt): Records the ECDSA addition.
- [Kaspad ECDSA Patch](https://github.com/kaspanet/kaspad/pull/1657/files): Adds ECDSA to the existing script engine, address encoding, and signature checks.
- [Kaspa Launch History](https://kaspa.org/lore): Dates the mainnet launch and records Toccata activation.
- [Rusty Kaspa Script Classes](https://github.com/kaspanet/rusty-kaspa/blob/v2.0.0/crypto/txscript/src/script_class.rs): Shows that both public-key checks use the same output script version.
- [Rusty Kaspa Fee Rule](https://raw.githubusercontent.com/kaspanet/rusty-kaspa/v2.0.0/consensus/src/processes/transaction_validator/tx_validation_in_utxo_context.rs): Calculates the fee from the same inputs and outputs regardless of signer.
- [Rusty Kaspa Activation Rule](https://github.com/kaspanet/rusty-kaspa/blob/v2.0.0/consensus/core/src/config/params.rs): Uses the same activation check for Crescendo and Toccata.
- [ECDSA Support](https://github.com/kaspanet/kaspad/pull/1657): ECDSA was merged on April 6, 2021, and shipped in v0.10.0 before mainnet launched in November 2021. It is a launch scheme.

## Watch List

- [Kaspa Improvement Proposals](https://github.com/kaspanet/kips/pulls): Check pull requests for new signature checks, script limits, and migration designs.
- [Rusty Kaspa Releases](https://github.com/kaspanet/rusty-kaspa/releases.atom): Check the release feed for new verifiers and mainnet activation rules.
- [Kaspa Research Forum](https://research.kas.pa/latest.rss): Check the feed for spend benchmarks, audits, and wallet proposals.
- [Kaspa Post-Quantum Vault Prototype](https://github.com/aglov413/kaspa-pqv): Check repository updates for audits and mainnet spend records.

## Open Questions

- Can users spend from audited custom locks at practical cost across several signature families and ordinary payment sizes?
- Will Kaspa adopt a standard wallet format for custom locks or a protocol plan for moving existing funds?
