# Morph

## Rated Path

Morph's execution client recovers the sender of an ordinary transaction from a secp256k1 ECDSA signature. The rating follows this native rule for transfers from key-controlled accounts.

## Approach

A new native signing scheme requires a network upgrade. Viridian added EIP-7702, which lets an account use contract code while retaining the original key's ability to authorize transactions. MorphTx can carry delegation authorizations and still uses a signing key for the transaction. Emerald added a built-in P-256 check for contracts at 6,900 gas.

## Why This Level

The None rule fits one fixed native scheme and no official migration plan for user signing. The strongest case for Level 2 is that a separate contract wallet can use P-256 to control its own balance. This uses a contract check under the existing sender rule. The roadmap's BLS work concerns rollup operation rather than user transaction signing.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Morph Transaction Signer](https://raw.githubusercontent.com/morph-l2/go-ethereum/morph-v2.2.7/core/types/transaction_signing.go), accessed 2026-11-30.

> Accounts with a correct delegation marker may still originate transactions.

Source: [Morph EIP-7702 Guide](https://docs.morph.network/docs/about-morph/eip7702), accessed 2026-11-30.

> P256Verify precompile

Source: [Morph Emerald Client Release](https://github.com/morph-l2/go-ethereum/releases/tag/morph-v2.1.0), accessed 2026-11-30.

## Sources

- [Bitget and Morph Partnership](https://www.bitget.com/support/articles/12560603836781): Bitget explains the Morph Foundation's role in the BGB roadmap.
- [Morph Tokenomics](https://morph.network/tokenomics): Morph describes BGB's roles in gas, governance, and settlement.
- [Morph Transaction Signer](https://raw.githubusercontent.com/morph-l2/go-ethereum/morph-v2.2.7/core/types/transaction_signing.go): The client recovers user transaction senders with secp256k1.
- [Morph Viridian Client Release](https://github.com/morph-l2/go-ethereum/releases/tag/morph-v2.0.7): The release identifies EIP-7702 as a change in the Viridian fork.
- [Morph Emerald Client Release](https://github.com/morph-l2/go-ethereum/releases/tag/morph-v2.1.0): The release lists the new built-in P-256 verifier.
- [Morph Protocol Parameters](https://raw.githubusercontent.com/morph-l2/go-ethereum/morph-v2.1.0/params/protocol_params.go): The parameter file gives the P-256 verification cost.
- [Morph EIP-7702 Guide](https://docs.morph.network/docs/about-morph/eip7702): The guide explains delegation and the ability of the original account to send transactions.
- [MorphTx Specification](https://docs.morph.network/docs/about-morph/morphtx): The specification lists the authorization fields and shows how a sender signs a MorphTx.
- [Morph Roadmap](https://docs.morph.network/docs/about-morph/roadmap): The roadmap places BLS in rollup work.

## Watch List

- [Morph Execution Client Releases](https://github.com/morph-l2/go-ethereum/releases): Read fork notes and tagged signer code for changes to sender recovery or signature checks.
- [MorphTx Specification](https://docs.morph.network/docs/about-morph/morphtx): Compare transaction versions for a signer field or a new native signature format.
- [Morph Roadmap](https://docs.morph.network/docs/about-morph/roadmap): Look for a migration that applies to user keys.
- [Morph EIP-7702 Guide](https://docs.morph.network/docs/about-morph/eip7702): Check for changes to how a delegated account can replace its original key authority.

## Open Questions

- Which mainnet wallets use P-256 to hold funds independently of a delegated ECDSA account?
