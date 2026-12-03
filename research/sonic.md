# Sonic

## Rated Path

Rate S transfers on Sonic. Fantom Opera is a separate legacy chain.

## Approach

The current client recovers the sender from an ECDSA signature. A new native scheme would need a change to the transaction signer.

## Why This Level

The public discussion shows a path. It leaves open how a new key would authorize spending and gas without the older key.

## Evidence

> replacing the per-event and transaction signatures with a NIST-standardized scheme such as Dilithium or Falcon

Source: [Primary evidence](https://www.soniclabs.com/blog/sonics-road-to-quantum-resistance/), accessed 2026-12-02.

## Sources

- [Sonic's client code defines the transaction sender and signature recovery.](https://github.com/0xsoniclabs/go-ethereum/blob/1d388d218ec0/core/types/transaction_signing.go#L479-L500)
- [The Brio release adds a built-in P-256 verifier for contracts.](https://github.com/0xsoniclabs/sonic/releases/tag/v2.2.0)
- [Sonic Labs discusses replacing transaction and consensus signatures.](https://www.soniclabs.com/blog/sonics-road-to-quantum-resistance/)
- [Sonic describes account delegation through EIP-7702.](https://docs.soniclabs.com/technology/pectra-compatibility/account-abstraction)

## Watch List

- [Sonic Releases](https://github.com/0xsoniclabs/sonic/releases): Look for account migration specs and native signer changes.
