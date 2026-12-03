# Zero

## Rated Path

Rate ZRO in the public EVM Zone and check Atlas owner authorization for withdrawals. Both are zones on Zero.

## Approach

The EVM Zone uses Ethereum's transaction types for user spending. Atlas has a separate owner signature rule for withdrawals to the EVM Zone.

## Why This Level

The rating covers user signatures. Proofs that verify zone execution and instruction keys that can place trades do not authorize user withdrawals.

## Evidence

> It runs the EVM with Ethereum's rules up to the Osaka upgrade.

Source: [Primary evidence](https://docs.layerzero.network/chain/evm-zone), accessed 2026-12-02.

## Sources

- [LayerZero describes signed Ethereum transactions, ZRO fees, and Atlas withdrawal settlement.](https://docs.layerzero.network/chain/evm-zone)
- [Atlas specifies how it verifies wallet signatures.](https://docs.atlas.layerzero.network/api/authentication)
- [LayerZero describes its lattice-based proof system.](https://layerzero.network/blog/introducing-akita)

## Watch List

- [Zero Documentation](https://docs.layerzero.network/chain): Check new zone releases and changes to user signatures.
