# Tezos

## Rated Path

Implicit accounts are the standard way to hold and spend tez. The address prefix selects Ed25519, secp256k1 ECDSA, P-256 ECDSA, or BLS12-381. This path rates the signature that authorizes an account's own transactions, not the signature checks a contract can perform.

## Approach

An on-chain vote can add or enable an implicit account type. Users opt in by moving tez to an address of that type. Mumbai added the `tz4` BLS account type. Ushuaia put the `tz5` ML-DSA-44 account type behind a flag. The account flag is separate from the Michelson `CHECK_SIGNATURE` path.

## Why This Level

Level 2 applies because the protocol supports several schemes and users can choose among them. A new native scheme needs an amendment. A Michelson contract can hold tez behind its own check, which is the strongest case for Level 1. The built-in ML-DSA-44 verifier is not a user-supplied scheme, and practical cost for arbitrary software verifiers is not established.

## Evidence

> Each prefix for addresses denotes a different cryptographic signing scheme.

Source: [Octez Accounts and Addresses](https://octez.tezos.com/docs/active/accounts.html), accessed 2026-11-30.

> Support for BLS signatures and introduction of a new account type whose address has the prefix `tz4` (whose keys are BLS-MinPk key pairs).

Source: [Mumbai Cryptography Changes](https://octez.tezos.com/docs/protocols/016_mumbai.html#cryptography), accessed 2026-11-30.

> At the very end of the period, the proposal is *activated*.

Source: [Octez Amendment and Voting Process](https://octez.tezos.com/docs/active/voting.html#periods), accessed 2026-11-30.

> These accounts use ML-DSA-44, the post-quantum signature scheme standardized by the US National Institute of Standards and Technology.

Source: [Introducing Quantumnet](https://spotlight.tezos.com/introducing-quantumnet/#from-tz5-to-quantumnet), accessed 2026-11-30.

## Sources

- [Octez Accounts and Addresses](https://octez.tezos.com/docs/active/accounts.html): Maps address prefixes to signatures and distinguishes implicit accounts from contracts.
- [Octez Amendment and Voting Process](https://octez.tezos.com/docs/active/voting.html): Explains how delegate votes activate amendments.
- [Mumbai Activation Announcement](https://research-development.nomadic-labs.com/Mumbai-is-live.html): Records the activation of the Mumbai amendment.
- [Mumbai Cryptography Changes](https://octez.tezos.com/docs/protocols/016_mumbai.html#cryptography): Specifies BLS accounts and the BLS Michelson check.
- [Ushuaia Protocol Changes](https://octez.tezos.com/docs/protocols/025_ushuaia.html): Specifies the ML-DSA-44 environment and the separate `tz5` account flag.
- [Introducing Quantumnet](https://spotlight.tezos.com/introducing-quantumnet/): Describes the experiment with ML-DSA-44 accounts.
- [Tezos Mainnet Protocol Constants](https://mainnet.smartpy.io/chains/main/blocks/head/context/constants): Exposes the account flag and the operation gas limit.
- [Ushuaia Michelson Key and Signature Parsing](https://raw.githubusercontent.com/tezos/tezos-mirror/master/src/proto_025_PsUshuai/lib_protocol/script_ir_translator.ml): Distinguishes key and signature decoding from the account flag check.
- [Ushuaia Michelson Interpreter](https://raw.githubusercontent.com/tezos/tezos-mirror/master/src/proto_025_PsUshuai/lib_protocol/script_interpreter.ml): Shows that `CHECK_SIGNATURE` calls the script signature verifier.
- [Ushuaia Michelson Signature Dispatch](https://raw.githubusercontent.com/tezos/tezos-mirror/master/src/proto_025_PsUshuai/lib_protocol/script_typed_ir.ml): Shows that the script verifier calls the protocol signature library.
- [Ushuaia Michelson Gas Cost Model](https://raw.githubusercontent.com/tezos/tezos-mirror/master/src/proto_025_PsUshuai/lib_protocol/michelson_v1_gas_costs_generated.ml): Defines a gas cost for the built-in ML-DSA-44 check.
- [Ushuaia Gas Unit Definitions](https://raw.githubusercontent.com/tezos/tezos-mirror/master/src/proto_025_PsUshuai/lib_protocol/gas_limit_repr.ml): Defines the units used by the gas model.
- [Mainnet Transfer Receipt](https://api.tzkt.io/v1/operations/ooRTuLPR3jxSsJieDRyrWjhny6chX5UGHPRyi5LGeAqZTqAVnib): Records a `tz1` transfer as a gas comparison point.
- [Quantumnet Transfer Receipt](https://quantumnet-tzkt.pqpark.dal.nomadic-labs.com/v1/operations/onpLX1AH12Kvty4iR5xdgLeqPvTTUb7PZWEq3dNJESZpV6UY7Pf): Records an applied transfer between two `tz5` accounts, not a contract spend.

## Watch List

- [Octez Protocol Changelogs](https://octez.tezos.com/docs/protocols/naming.html): Check each protocol's cryptography section for account flags, schemes, and key rotation.
- [Tezos Merge Requests](https://gitlab.com/tezos/tezos/-/merge_requests): Look for changes to the account flag, Michelson verification, and gas tests.
- [Mainnet Protocol Constants](https://mainnet.smartpy.io/chains/main/blocks/head/context/constants): Check the JSON value of `tz5_account_enable`.
- [Nomadic Labs Blog](https://research-development.nomadic-labs.com/blog.html): Look for amendment proposals and activation announcements.
- [Quantumnet Dashboard](https://quantumnet.pqpark.dal.nomadic-labs.com/): Look for new account types and applied test transfers.

## Open Questions

- Which amendment, if any, enables `tz5` on mainnet or lets an existing account opt in without moving funds?
- The code does not gate the Michelson verifier with the account flag. Can a mainnet contract receipt confirm an ML-DSA-44-controlled spend and its full cost? The native-account rollout is a separate check.
