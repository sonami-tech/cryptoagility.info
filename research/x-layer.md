# X Layer

## Rated Path

The rated path is an ordinary account spending OKB and paying fees on X Layer. The execution rules use secp256k1 ECDSA to authenticate the sender of a user-signed transaction.

## Approach

The RIP-7212 P-256 verifier lets smart wallets check passkeys during contract execution. It does not change native sender recovery. X Layer uses the OP Stack and sets its own fork schedule. The OP Labs migration roadmap is subject to governance approval, and the reviewed X Layer sources do not commit to it.

## Why This Level

None applies. No public plan or core discussion for a new native signer on X Layer was found. The best case for Level 2 is the built-in passkey verifier, but it is not a native sender verifier. The best case for Level 3 is the OP Labs roadmap, but using the OP Stack does not establish that X Layer will adopt that roadmap.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [OKX OP Geth Transaction Signing](https://raw.githubusercontent.com/okx/op-geth/main/core/types/transaction_signing.go), accessed 2026-11-30.

> The smart account verifies the signature using RIP-7212's efficient precompile

Source: [OKX RIP-7212 Guide](https://www.okx.com/learn/revolutionizing-x-layer-with-secp256r1-support), accessed 2026-11-30.

> The 2-of-2 smart wallet architecture means transactions require authorisation from both you and OKX.

Source: [OKX Pay Product Disclosure](https://www.okx.com/help/okx-pay-product-disclosure-statement), accessed 2026-11-30.

> on OP Mainnet and across OP Stack chains, subject to governance approval.

Source: [OP Labs Post-Quantum Roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain), accessed 2026-11-30.

> X Layer also introduces a custom hardfork named Jovian, corresponding to OP Stack Network Upgrade 17.

Source: [OKX Execution Architecture](https://www.okx.com/en-us/learn/from-geth-to-reth), accessed 2026-11-30.

## Sources

- [X Layer Network Information](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/build-on-xlayer/network-information): The guide identifies OKB as the native currency.
- [OKX Execution Architecture](https://www.okx.com/en-us/learn/from-geth-to-reth): OKX describes its OP Stack execution client and network-specific changes.
- [OKX OP Geth Transaction Signing](https://raw.githubusercontent.com/okx/op-geth/main/core/types/transaction_signing.go): The client code shows how nodes recover the sender of a signed transaction.
- [X Layer Reth Dependencies](https://raw.githubusercontent.com/okx/xlayer-reth/main/Cargo.toml): The manifest identifies OP Stack dependencies and secp256k1 support.
- [OKX RIP-7212 Guide](https://www.okx.com/learn/revolutionizing-x-layer-with-secp256r1-support): The guide explains who calls the verifier and gives the original gas charge.
- [OKX Pay Product Disclosure](https://www.okx.com/help/okx-pay-product-disclosure-statement): The disclosure describes the wallet's co-signature rule.
- [Safe Passkey Guide](https://docs.safe.global/advanced/passkeys/passkeys-safe): Safe explains verification with a built-in check or a contract fallback.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports a gas benchmark for P-256 verification in Solidity.
- [OP Labs Post-Quantum Roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain): Describes the proposed migration for OP Stack chains, subject to governance approval.

## Watch List

- [X Layer Reth Releases](https://github.com/okx/xlayer-reth/releases): Look for new signed transaction types or sender recovery rules.
- [X Layer OP Node Releases](https://github.com/okx/optimism/releases): Check for fork schedules that activate new account validation rules.
- [OKX Developer Articles](https://www.okx.com/en-us/learn/category/developer): Look for an X Layer migration plan that lets ordinary accounts use new key types.

## Open Questions

- What gas charge does the active X Layer mainnet fork apply to the P-256 verifier?
