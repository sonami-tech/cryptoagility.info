# Immutable Chain

## Rated Path

Rate native IMX spending on the unified Immutable Chain.

## Approach

The live chain uses EVM sender recovery. Passport uses smart contract wallets and can sponsor gas.

## Why This Level

Legacy Immutable X had a separate signing path and was retired. Passport sponsorship does not add a native signer on the current chain.

## Evidence

> the signature (V, R, S) using secp256k1

Source: [Primary evidence](https://github.com/immutable/immutable-geth/blob/v1.0.0-beta.18/core/types/transaction_signing.go), accessed 2026-12-02.

## Sources

- [Immutable identifies its live EVM chain and IMX gas coin.](https://docs.immutable.com/docs/products/immutable-chain/overview)
- [Immutable lists execution differences from Ethereum.](https://docs.immutable.com/docs/products/immutable-chain/differences-from-ethereum)
- [Immutable documents the legacy chain retirement and asset migration.](https://docs.immutable.com/docs/products/immutable-chain/immutable-x-deprecation)
- [Immutable explains Passport wallet authentication.](https://docs.immutable.com/docs/products/passport/architecture)
- [Immutable’s execution client defines the native sender check.](https://github.com/immutable/immutable-geth/blob/v1.0.0-beta.18/core/types/transaction_signing.go)

## Watch List

- [Immutable Chain Documentation](https://docs.immutable.com/docs/products/immutable-chain/overview): Check execution upgrades for support for a new native signer.
