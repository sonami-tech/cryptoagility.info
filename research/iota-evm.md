# IOTA EVM

## Rated Path

Rate transfers of the IOTA gas coin on IOTA EVM, separate from IOTA Layer 1.

## Approach

IOTA EVM uses Ethereum-style sender recovery on its own execution ledger. A new native scheme would need a change to that rule.

## Why This Level

The Layer 1 Move authenticator does not replace sender recovery on this chain.

## Evidence

> Tokens in an Ethereum account can only be moved by sending an Ethereum transaction signed by the same address.

Source: [Primary evidence](https://docs.iota.org/developer/iota-evm/explanations/how-accounts-work), accessed 2026-12-02.

## Sources

- [IOTA documents its live Layer 2 and bridge.](https://docs.iota.org/developer/iota-evm/getting-started/networks-and-chains)
- [The IOTA EVM explorer records transactions on the separate ledger.](https://explorer.evm.iota.org/)
- [IOTA publishes the Wasp execution client.](https://github.com/iotaledger/wasp)
- [IOTA explains how an EVM account authorizes a withdrawal or transfer.](https://docs.iota.org/developer/iota-evm/explanations/how-accounts-work)

## Watch List

- [IOTA EVM Releases](https://github.com/iotaledger/wasp/releases): Check execution upgrades for sender and fee authorization changes.
