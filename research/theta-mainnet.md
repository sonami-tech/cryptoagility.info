# Theta Mainnet

## Rated Path

Rate native THETA and TFUEL on the main ledger. Do not count third-party Metachain subchains with it.

## Approach

The native send handler checks an ECDSA signature. The EVM path uses the same scheme.

## Why This Level

Guardian signatures and analytics subchain transactions do not authorize a user's mainnet funds.

## Evidence

> 64 bytes ECDSA signature + 1 byte recovery id

Source: [Primary evidence](https://github.com/thetatoken/theta-protocol-ledger/blob/v4.1.3/crypto/signatureutils.go#L28-L35), accessed 2026-12-02.

## Sources

- [Theta's send handler verifies the sender and charges fees.](https://github.com/thetatoken/theta-protocol-ledger/blob/v4.1.3/ledger/execution/tx_send.go#L75-L91)
- [Theta's signing code defines its recoverable ECDSA signatures.](https://github.com/thetatoken/theta-protocol-ledger/blob/v4.1.3/crypto/signatureutils.go#L28-L35)
- [Theta explains the main chain and its separate Metachain subchains.](https://docs.thetatoken.org/docs/theta-metachain-overview)

## Watch List

- [Theta Ledger Releases](https://github.com/thetatoken/theta-protocol-ledger/releases): Check for upgrades that change how native sends are signed.
