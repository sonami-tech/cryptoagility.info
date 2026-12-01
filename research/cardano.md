# Cardano

## Rated Path

The rated path is a native ADA output locked by a payment key. The ledger requires an Ed25519 witness to spend it. A Plutus script can be the only spend rule on a separate output, but a transaction that runs Plutus also needs key-authorized collateral.

## Approach

CPS-0030 discusses migration of base-layer payment keys. Draft CIP-0197 covers proof of wallet seed ownership for migration. Draft CIP-0206 adds proposed ML-DSA and SLH-DSA checks for Plutus, not for payment-key witnesses.

## Why This Level

Level 3 starts at the ledger's rule for accepting a payment-key witness. Conway defines a single form of key witness, and the ledger fixes its verifier to Ed25519. A new scheme needs a new rule that selects the verifier and binds it to the payment credential so that Ed25519 cannot spend that output. CPS-0030 discusses the migration but does not specify a plug-in for this rule. Plutus built-ins are the strongest case for Level 2. CIP-0040 and the ledger rules show why they do not qualify: a Plutus spend still needs a payment-key witness for collateral.

## Evidence

> To spend, you provide the public key and a signature.

Source: [Cardano Addresses](https://developers.cardano.org/docs/developers/curriculum/fundamentals/core-concepts/addresses/), accessed 2026-11-30.

> To spend, you provide the script and satisfy its validation logic.

Source: [Cardano Addresses](https://developers.cardano.org/docs/developers/curriculum/fundamentals/core-concepts/addresses/), accessed 2026-11-30.

> On-chain, this requires a hard fork.

Source: [CIP-0049: ECDSA and Schnorr Built-ins](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-0049/README.md), accessed 2026-11-30.

> `vkeywitness = [vkey, signature]`

Source: [Conway Transaction Encoding](https://raw.githubusercontent.com/IntersectMBO/cardano-ledger/085b8cc6b17c808b241d00096dfa27c0fcd09f12/eras/conway/impl/cddl/data/conway.cddl), accessed 2026-11-30.

> `type DSIGN = DSIGN.Ed25519DSIGN`

Source: [Ledger Signature Type](https://raw.githubusercontent.com/IntersectMBO/cardano-ledger/085b8cc6b17c808b241d00096dfa27c0fcd09f12/libs/cardano-ledger-core/src/Cardano/Ledger/Keys/Internal.hs), accessed 2026-11-30.

> Cannot be a script address

Source: [CIP-0040: Collateral Outputs](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-0040/README.md), accessed 2026-11-30.

## Sources
- [Cardano Addresses](https://developers.cardano.org/docs/developers/curriculum/fundamentals/core-concepts/addresses/): Distinguishes key and script payment credentials.
- [CIP-0049: ECDSA and Schnorr Built-ins](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-0049/README.md): Specifies new Plutus verifiers and their hard-fork requirement.
- [CIP-0040: Collateral Outputs](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-0040/README.md): Explains collateral for script validation.
- [CPS-0030: Post-Quantum Settlement](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CPS-0030/README.md): Sets out migration options for payment keys.
- [Draft CIP-0197](https://github.com/cardano-foundation/CIPs/pull/1242): Describes and prototypes wallet seed-ownership proofs.
- [Draft CIP-0206](https://github.com/cardano-foundation/CIPs/pull/1300): Specifies candidate post-quantum Plutus built-ins.
- [Plutus PR 7773](https://github.com/IntersectMBO/plutus/pull/7773): Measures a handwritten Ed25519 verifier in Plutus.
- [Koios Epoch Parameters](https://api.koios.rest/api/v1/epoch_params?_epoch_no=670&select=epoch_no,max_tx_size,max_tx_ex_mem,max_tx_ex_steps,min_fee_a,min_fee_b): Gives a fixed mainnet reference for transaction size and execution limits.
- [Preview Lamport Spend](https://preview.cexplorer.io/tx/eb5f4c1350987fc15d9fad530c659fee952f5d67dd6664796684ef96773bc84b): Records the reduced-strength script spend on testnet.
- [Lamport Prototype](https://raw.githubusercontent.com/willpiam/lamport-cardano/master/ReadMe.md): Describes the reduced-strength and full-size experiments.
- [Conway Transaction Encoding](https://raw.githubusercontent.com/IntersectMBO/cardano-ledger/085b8cc6b17c808b241d00096dfa27c0fcd09f12/eras/conway/impl/cddl/data/conway.cddl): Defines the transaction witness and fixed public key and signature fields.
- [Ledger Signature Type](https://raw.githubusercontent.com/IntersectMBO/cardano-ledger/085b8cc6b17c808b241d00096dfa27c0fcd09f12/libs/cardano-ledger-core/src/Cardano/Ledger/Keys/Internal.hs): Fixes the ledger signature type to Ed25519.
- [Ledger Collateral Rule](https://github.com/IntersectMBO/cardano-ledger/blob/085b8cc6b17c808b241d00096dfa27c0fcd09f12/eras/alonzo/impl/src/Cardano/Ledger/Alonzo/Rules/Utxo.hs): Rejects script-locked collateral for Plutus transactions.

## Watch List
- [Cardano Improvement Proposals](https://github.com/cardano-foundation/CIPs/pulls): Search for payment credential changes, migration proofs, and post-quantum Plutus built-ins.
- [Cardano Node Releases](https://github.com/IntersectMBO/cardano-node/releases): Check release notes for hard-fork rules and new payment key types.
- [Plutus Releases](https://github.com/IntersectMBO/plutus/releases): Review verifier built-ins, cost models, and reference benchmarks.
- [Koios Epoch Parameters](https://api.koios.rest/api/v1/epoch_params?order=epoch_no.desc&limit=1): Check limits before comparing full-strength script spends with ordinary payments.

## Open Questions
- Which proposal will define a new payment credential and the steps to migrate existing ADA held by key credentials?
