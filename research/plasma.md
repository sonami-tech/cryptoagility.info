# Plasma

## Rated Path

Rate direct XPL transfers. Stablecoin and bridge services do not set the native signer.

## Approach

The Reth-based execution layer uses Ethereum transaction signing. A protocol-sponsored stablecoin transfer has a separate fee path.

## Why This Level

Stablecoin fee sponsorship changes who pays. It does not add a native signing scheme for XPL spending.

## Evidence

> Plasma uses Ethereum's account model and state structure

Source: [Primary evidence](https://docs.plasma.to/docs/plasma-chain/network-information/differences-ethereum-and-plasma), accessed 2026-12-02.

## Sources

- [Plasma documents its live network and XPL currency.](https://docs.plasma.to/docs/plasma-chain/network-information/connect-to-plasma)
- [Plasma explains its Reth execution layer and Ethereum compatibility.](https://docs.plasma.to/docs/plasma-chain/architecture/execution)
- [Plasma describes the features it adds to Ethereum-style execution.](https://docs.plasma.to/docs/plasma-chain/network-information/differences-ethereum-and-plasma)

## Watch List

- [Plasma Execution Documentation](https://docs.plasma.to/docs/plasma-chain/architecture/execution): Check execution updates for new transaction and signer types.
