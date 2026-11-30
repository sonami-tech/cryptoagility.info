# Cardano

## Rated Path

The rated path is the standard payment credential used to spend native ADA. A key payment credential requires an Ed25519 signature. A script payment credential is a separate path that can make a Plutus script the sole spend rule for its outputs. Collateral is a separate transaction input.

## Approach

A hard fork would add a standard payment key scheme. CPS-0030 discusses migration options for settlement, including payment keys. Draft CIP-0197 addresses proof of wallet seed ownership. Draft CIP-0206 specifies ML-DSA and SLH-DSA built-ins for Plutus, which would extend script checks separately from payment keys.

## Why This Level

This meets Level 3. Standard payment keys use one scheme, a replacement needs a fork, and there is a migration design path. The strongest case for Level 2 counts Plutus outputs because a script can hold native ADA behind built-in ECDSA or Schnorr checks. Those checks are script instructions rather than standard payment key types. The handwritten Plutus Ed25519 benchmark exceeded the cited transaction execution limits. A reduced-strength Lamport test shows a custom spend, but it does not establish practical use of arbitrary full-strength schemes.

## Evidence

> To spend, you provide the public key and a signature.

Source: [Cardano Addresses](https://developers.cardano.org/docs/developers/curriculum/fundamentals/core-concepts/addresses/), accessed 2026-11-30.

> To spend, you provide the script and satisfy its validation logic.

Source: [Cardano Addresses](https://developers.cardano.org/docs/developers/curriculum/fundamentals/core-concepts/addresses/), accessed 2026-11-30.

> On-chain, this requires a hard fork.

Source: [CIP-0049: ECDSA and Schnorr Built-ins](https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-0049/README.md), accessed 2026-11-30.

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

## Watch List
- [Cardano Improvement Proposals](https://github.com/cardano-foundation/CIPs/pulls): Search for payment credential changes, migration proofs, and post-quantum Plutus built-ins.
- [Cardano Node Releases](https://github.com/IntersectMBO/cardano-node/releases): Check release notes for hard-fork rules and new payment key types.
- [Plutus Releases](https://github.com/IntersectMBO/plutus/releases): Review verifier built-ins, cost models, and reference benchmarks.
- [Koios Epoch Parameters](https://api.koios.rest/api/v1/epoch_params?order=epoch_no.desc&limit=1): Check limits before comparing full-strength script spends with ordinary payments.

## Open Questions
- Which proposal will define a new payment credential and the steps to migrate existing ADA held by key credentials?
