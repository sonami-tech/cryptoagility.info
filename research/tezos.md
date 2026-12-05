# Tezos

## Rated Path

The rated path is an implicit account sending tez. The source account signs the manager operation and pays its fee from the same balance. The address prefix selects the key type. Contract signature checks do not change the manager that signs and pays.

## Approach

The standing amendment process can add a key type and address prefix. Mumbai added `tz4` for BLS12-381. Ushuaia added `tz5` for ML-DSA-44 behind an account flag. A user opts in by moving tez to the address for the new key. The `tz5` account flag is separate from the Michelson signature check.

## Why This Level

Level 2 applies. Mumbai’s `tz4` and Ushuaia’s `tz5` reuse the manager-operation rule: the same source account authorizes the transfer with its own key and pays the fee. The prefix selects the verifier and does not change that rule. The Mumbai activation and the `tz5` transfer on Quantumnet show the path with no older-scheme signature. Level 3 is the strongest alternative if a new prefix is treated as a new account model. The Octez rules show that the prefix only selects the key type on this spending path.

## Evidence

> Each prefix for addresses denotes a different cryptographic signing scheme.

Source: [Octez Accounts and Addresses](https://octez.tezos.com/docs/active/accounts.html), accessed 2026-11-30.

> Support for BLS signatures and introduction of a new account type whose address has the prefix `tz4` (whose keys are BLS-MinPk key pairs).

Source: [Mumbai Cryptography Changes](https://octez.tezos.com/docs/protocols/016_mumbai.html#cryptography), accessed 2026-11-30.

> At the very end of the period, the proposal is *activated*.

Source: [Octez Amendment and Voting Process](https://octez.tezos.com/docs/active/voting.html#periods), accessed 2026-11-30.

> These accounts use ML-DSA-44, the post-quantum signature scheme standardized by the US National Institute of Standards and Technology.

Source: [Introducing Quantumnet](https://spotlight.tezos.com/introducing-quantumnet/#from-tz5-to-quantumnet), accessed 2026-11-30.

> A manager operation is issued by a single manager account which signs the operation and pays the fees to the baker for its inclusion in a block.

Source: [Octez Manager Operations](https://octez.tezos.com/docs/active/blocks_ops.html#manager-operations), accessed 2026-11-30.

## Sources

- [Octez Manager Operations](https://octez.tezos.com/docs/active/blocks_ops.html#manager-operations): The same source account signs the operation and pays its fee.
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
- [First tz4 Transfer](https://tzkt.io/ooJ9XygpLuFqgLtXMMcMuPegi6XBBqzwXLQ6cHN6bFbthyQ1RFg): On September 18, 2025, at level 10,271,840, tz4 account `tz4GdvBN…eChz` revealed its BLS key and sent 0.669 tez, paying both fees. A scan of all user accounts found 17 tz4 accounts and no earlier tz4 transfer. Every quarter from 2023 Q4 to 2025 Q2 had no qualifying transfers, so Mature is not met.

## Watch List

- [Octez Protocol Changelogs](https://octez.tezos.com/docs/protocols/naming.html): Check each protocol's cryptography section for account flags, schemes, and key rotation.
- [Tezos Merge Requests](https://gitlab.com/tezos/tezos/-/merge_requests): Look for changes to the account flag, Michelson verification, and gas tests.
- [Mainnet Protocol Constants](https://mainnet.smartpy.io/chains/main/blocks/head/context/constants): Check the JSON value of `tz5_account_enable`.
- [Nomadic Labs Blog](https://research-development.nomadic-labs.com/blog.html): Look for amendment proposals and activation announcements.
- [Quantumnet Dashboard](https://quantumnet.pqpark.dal.nomadic-labs.com/): Look for new account types and applied test transfers.

## Open Questions

- Which amendment, if any, enables `tz5` on mainnet or lets an existing account opt in without moving funds?
- The code does not gate the Michelson verifier with the account flag. Can a mainnet contract receipt confirm an ML-DSA-44-controlled spend and its full cost? The native-account rollout is a separate check.
