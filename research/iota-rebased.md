# IOTA Rebased

## Rated Path

Rate native IOTA sends, including sends from an abstract account. Rate IOTA EVM separately.

## Approach

Users can rotate an abstract account's Move authenticator. The authenticator approves the transaction, and the account can pay gas from its own IOTA.

## Why This Level

A new verifier fits the existing abstract account and fee rules. For Level 1, confirm who can set or replace a Move authenticator, which verifier implementations fit its gas limit, and the full transfer fees and inclusion times under heavy demand.

## Evidence

> The authenticator function runs under a protocol-level gas limit.

Source: [Primary evidence](https://docs.iota.org/developer/move/explanations/account-abstraction/components), accessed 2026-12-02.

## Sources

- [IOTA documents the standard transaction signature formats.](https://docs.iota.org/developer/cryptography/transaction-auth/signatures)
- [IOTA describes live Move authenticators, rotation, and gas limits.](https://docs.iota.org/developer/move/explanations/account-abstraction/components)
- [IOTA explains how an abstract account funds and pays for its own transactions.](https://docs.iota.org/developer/tutorials/account-abstraction/basic-authentication-flow)
- [The IOTA Foundation reports live account abstraction and testing of post-quantum schemes.](https://blog.iota.org/update-q2-2026/)
- [IOTA specifies the account abstraction rules.](https://github.com/iotaledger/IIPs/blob/main/iips/IIP-0009/IIP-0009.md)
- [IOTA’s protocol 19 release added passkey authentication.](https://github.com/iotaledger/iota/releases/tag/v1.16.2)
- Launch Key Set (December 5, 2026): Release v1.0.0 on May 5, 2025, already had Ed25519, secp256k1, secp256r1, MultiSig, zkLogin, and passkeys. Protocol v42 built-in authenticators on devnet cover the same algorithms. No built-in verifier adds a new algorithm, so Progress follows the roadmap. The [Q2 2026 update](https://blog.iota.org/update-q2-2026/) says post-quantum schemes are in benchmarking for account use, which supports Planned.

## Watch List

- [IOTA Improvement Proposals](https://github.com/iotaledger/IIPs): Check for new account verifiers and published mainnet transactions with gas measurements.

## Open Questions

- When will the IOTA Foundation publish code or an IIP for a post-quantum account scheme? Without one, the Q2 2026 statement is the only support for Planned.
