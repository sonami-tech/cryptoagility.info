# X Layer

## Rated Path

The rated path is an ordinary account spending OKB on X Layer. The execution rules use secp256k1 ECDSA to authenticate the sender of a user-signed transaction.

## Approach

RIP-7212 provides a built-in P-256 verifier that smart wallets can call for passkeys. OKX reported a 3,450 gas charge for its RIP-7212 configuration. Safe documents a Solidity fallback, and Daimo reports about 330,000 gas for its Solidity verifier. OKX Pay uses a wallet that requires both the user and OKX to authorize a payment.

## Why This Level

None fits because native sender validation has one fixed scheme and the reviewed sources show no official migration plan. Passkey wallets are the strongest case for Level 2 because they use a second scheme with a built-in verifier. The verifier checks a smart wallet's authorization during execution and leaves the native sender rule unchanged.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [OKX OP Geth Transaction Signing](https://raw.githubusercontent.com/okx/op-geth/main/core/types/transaction_signing.go), accessed 2026-11-30.

> The smart account verifies the signature using RIP-7212's efficient precompile

Source: [OKX RIP-7212 Guide](https://www.okx.com/learn/revolutionizing-x-layer-with-secp256r1-support), accessed 2026-11-30.

> The 2-of-2 smart wallet architecture means transactions require authorisation from both you and OKX.

Source: [OKX Pay Product Disclosure](https://www.okx.com/help/okx-pay-product-disclosure-statement), accessed 2026-11-30.

## Sources

- [X Layer Network Information](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/build-on-xlayer/network-information): The guide identifies OKB as the native currency.
- [OKX Execution Architecture](https://www.okx.com/en-us/learn/from-geth-to-reth): OKX describes its OP Stack execution client and network-specific changes.
- [OKX OP Geth Transaction Signing](https://raw.githubusercontent.com/okx/op-geth/main/core/types/transaction_signing.go): The client code shows how nodes recover the sender of a signed transaction.
- [X Layer Reth Dependencies](https://raw.githubusercontent.com/okx/xlayer-reth/main/Cargo.toml): The manifest identifies OP Stack dependencies and secp256k1 support.
- [OKX RIP-7212 Guide](https://www.okx.com/learn/revolutionizing-x-layer-with-secp256r1-support): The guide explains who calls the verifier and gives the original gas charge.
- [OKX Pay Product Disclosure](https://www.okx.com/help/okx-pay-product-disclosure-statement): The disclosure describes the wallet's co-signature rule.
- [Safe Passkey Guide](https://docs.safe.global/advanced/passkeys/passkeys-safe): Safe explains verification with a built-in check or a contract fallback.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports a gas benchmark for P-256 verification in Solidity.

## Watch List

- [X Layer Reth Releases](https://github.com/okx/xlayer-reth/releases): Look for new signed transaction types or sender recovery rules.
- [X Layer OP Node Releases](https://github.com/okx/optimism/releases): Check for fork schedules that activate new account validation rules.
- [OKX Developer Articles](https://www.okx.com/en-us/learn/category/developer): Look for an X Layer migration plan that lets ordinary accounts use new key types.

## Open Questions

- What gas charge does the active X Layer mainnet fork apply to the P-256 verifier?
