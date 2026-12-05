# THORChain

## Rated Path

Rate native RUNE transfers and their fees on THORChain.

## Approach

THORNode checks the account’s stored key and charges the native fee to the same signer across key types.

## Why This Level

The SDK verifier supports additional keys within the same send and fee rules. Vault signatures are separate.

## Evidence

> Native Transaction Fee

Source: [Primary evidence](https://dev.thorchain.org/concepts/fees.html), accessed 2026-12-02.

## Sources

- [THORChain documents the fee on native transactions.](https://dev.thorchain.org/concepts/fees.html)
- [The developer guide shows how to submit signed THORChain transactions.](https://dev.thorchain.org/concepts/sending-transactions.html)
- [THORNode publishes its transaction checks.](https://gitlab.com/thorchain/thornode/-/raw/v3.21.2/app/ante.go)
- [THORNode deducts the fee from the first signer.](https://gitlab.com/thorchain/thornode/-/raw/v3.21.2/x/thorchain/handler_send.go)
- [The SDK release supports account signature checks across key types.](https://github.com/cosmos/cosmos-sdk/blob/v0.53.0/x/auth/ante/sigverify.go)
- [THORNode v3.9.0](https://gitlab.com/thorchain/thornode/-/releases/v3.9.0): The upgrade at block 22,198,000 on July 31, 2025, moved to Cosmos SDK 0.53, which accepts Ed25519 account signatures. Earlier SDK versions rejected Ed25519. P-256 entered with SDK 0.45.1 in v1.82.0, but its mainnet date is unverified. No transfer with either key is confirmed, so the rating is In Development.

## Watch List

- [THORNode Releases](https://gitlab.com/thorchain/thornode/-/releases): Look for changes to the user signature and fee rules.
