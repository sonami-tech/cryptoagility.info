# Kaia

## Rated Path

Rate native KAIA transfers and fees. Stablecoin settlement and issuer controls are separate.

## Approach

Kaia can replace the key stored for an account. Its native transaction check still recovers a secp256k1 public key from the signature.

## Why This Level

Changing keys or signing roles keeps the same signature scheme. The stablecoin agreement does not establish an upgrade to ordinary KAIA spending.

## Evidence

> Signatures in transactions are verified with this key.

Source: [Primary evidence](https://docs.kaia.io/learn/accounts/), accessed 2026-12-02.

## Sources

- [Kaia documents its account key types and roles.](https://docs.kaia.io/learn/accounts/)
- [Kaia's node code defines public keys for its account signer.](https://github.com/kaiachain/kaia/blob/v1.0.3/blockchain/types/accountkey/public_key.go)
- [Kaia’s Osaka upgrade adds a P-256 contract verifier.](https://github.com/kaiachain/kaia/releases/tag/v2.2.2)
- [BTQ announced an agreement with Kaia for wallet and stablecoin protection.](https://www.prnewswire.com/news-releases/btq-technologies-to-bring-post-quantum-security-to-line-nexts-unifi-wallet-under-commercial-agreement-with-kaia-dlt-foundation-302894062.html)

## Watch List

- [Kaia Improvement Proposals](https://kips.kaia.io/all): Look for a proposed replacement signer and a native transaction migration.
