# MemeCore

## Rated Path

The rated path is a native M transfer from an ordinary account. The node uses the secp256k1 ECDSA signature to recover the sender. The same account pays the fee.

## Approach

A native alternative would need a protocol change to sender recovery. CanPraTree added BLS operations for contracts and EIP-7702 delegation. A delegated account still accepts the original ECDSA key as its authority.

## Why This Level

Level None applies. The published upgrades do not show core work or discussion on a new signer for native transfers. CanPraTree is the strongest case for a different level, but its BLS checks serve contracts and its delegation leaves the old key in control. A separate contract wallet can hold M, but the Falcon-512 benchmark of about 500,000 gas measures a reference EVM, not a practical MemeCore spend.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Go-MemeCore Transaction Signing](https://raw.githubusercontent.com/memecore-foundation/Go-MemeCore/master/core/types/transaction_signing.go), accessed 2026-11-30.

> EIP-7702 enables smart-account features (batching, sponsorship) for existing EOAs.

Source: [MemeCore Hard Forks](https://docs.memecore.com/support/hardforks), accessed 2026-11-30.

> st.state.SubBalance(st.msg.From, mgvalU256, tracing.BalanceDecreaseGasBuy)

Source: [Go-MemeCore State Transition](https://raw.githubusercontent.com/memecore-foundation/Go-MemeCore/master/core/state_transition.go), accessed 2026-11-30.

## Sources

- [Go-MemeCore State Transition](https://raw.githubusercontent.com/memecore-foundation/Go-MemeCore/master/core/state_transition.go): Shows that gas is paid from the sender’s balance.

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
