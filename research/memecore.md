# MemeCore

## Rated Path

The rated path is an ordinary account sending native M on MemeCore. The node recovers the sender from the transaction signature and debits that account.

## Approach

The client uses secp256k1 ECDSA to authenticate native transactions. A hard fork would be needed to add another native signing scheme. CanPraTree added BLS operations for contracts and EIP-7702 delegation for existing accounts. The original ECDSA key retains the authority to replace or clear a delegation.

## Why This Level

No Crypto Agility fits because the native sender uses one scheme and the published upgrade record gives no official migration to another. CanPraTree is the strongest case for Level 3, but its delegation rules still rely on ECDSA for the account's root authority. A separate smart wallet can hold M and check a different scheme. An experimental Falcon-512 check on a reference EVM costs about 500,000 gas including transaction overhead. That benchmark does not measure a MemeCore withdrawal or alter its native account rules.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Go-MemeCore Transaction Signing](https://raw.githubusercontent.com/memecore-foundation/Go-MemeCore/master/core/types/transaction_signing.go), accessed 2026-11-30.

> EIP-7702 enables smart-account features (batching, sponsorship) for existing EOAs.

Source: [MemeCore Hard Forks](https://docs.memecore.com/support/hardforks), accessed 2026-11-30.

## Sources

- [MemeCore Hard Forks](https://docs.memecore.com/support/hardforks): Lists CanPraTree delegation and BLS contract operations.
- [Connect to MemeCore](https://docs.memecore.com/memecore/connect-to-memecore): Identifies M as the network currency.
- [Go-MemeCore Transaction Signing](https://raw.githubusercontent.com/memecore-foundation/Go-MemeCore/master/core/types/transaction_signing.go): Shows how the client recovers the transaction sender.
- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702): Defines ECDSA authorization to set or clear account delegation.
- [ZKNox ETHFALCON](https://github.com/ZKNoxHQ/ETHFALCON): Gives an experimental Falcon-512 benchmark on a reference EVM.

## Watch List

- [Go-MemeCore Releases](https://github.com/memecore-foundation/Go-MemeCore/releases): Check release notes for new signer types, transaction formats, and fork rules.
- [MemeCore Hard Forks](https://docs.memecore.com/support/hardforks): Compare new fork entries for account validation and key retirement changes.
- [Go-MemeCore Pull Requests](https://github.com/memecore-foundation/Go-MemeCore/pulls): Search for proposed changes to transaction signing, sender recovery, and account delegation.
- [Connect to MemeCore](https://docs.memecore.com/memecore/connect-to-memecore): Check testnet connection details when a new signer is announced. Look for a native M send that uses it.

## Open Questions

None.
