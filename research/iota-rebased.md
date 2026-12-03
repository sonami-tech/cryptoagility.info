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

## Watch List

- [IOTA Improvement Proposals](https://github.com/iotaledger/IIPs): Check for new account verifiers and published mainnet transactions with gas measurements.
