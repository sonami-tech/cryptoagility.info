# Decred

## Rated Path

Rate direct DCR spending. Treasury authorization and mixing privacy use separate rules.

## Approach

An output can select an alternate signature check. The chosen key can unlock the output, and the standard input and output amounts cover the fee.

## Why This Level

The alternate signature opcode and existing fee rule can support another verifier through a consensus upgrade. An older key has no authority over a dedicated alternate-key output.

## Evidence

> In the future, it is trivial to add new signature schemes in a soft fork, such as those that are quantum secure.

Source: [Primary evidence](https://docs.decred.org/research/elliptic-curve-signature-algorithms/), accessed 2026-12-02.

## Sources

- [Decred explains the alternate signature opcode and its intended use for new schemes.](https://docs.decred.org/research/elliptic-curve-signature-algorithms/)
- [Decred lists the alternate signature opcodes.](https://devdocs.decred.org/developer-guides/transactions/txscript/opcodes/)
- [Decred's node implements alternate-key payment scripts.](https://github.com/decred/dcrd/blob/master/txscript/stdaddr/addressv0.go)
- [Decred describes how its consensus upgrades are activated.](https://docs.decred.org/governance/consensus-rule-voting/overview/)
- Launch Key Check (December 5, 2026): The initial dcrd commit on February 7, 2016, already had `OP_CHECKSIGALT` with Ed25519 and Schnorr. Mainnet launched the next day, so both are launch schemes.

## Watch List

- [Decred Change Proposals](https://github.com/decred/dcps): Watch for proposed signature types and upgrade activation.
