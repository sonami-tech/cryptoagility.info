# Gnosis Chain

## Rated Path

Rate ordinary xDAI transfers and fees on Gnosis Chain. Check the chain's migration separately from validator signing.

## Approach

The current chain uses Ethereum-style recovery for the sender and charges gas in xDAI. Safe wallets can set contract-level signing rules.

## Why This Level

The Falcon demo uses a contract and a separate test network. It does not establish a path to new native xDAI signatures.

## Evidence

> A post-quantum signature was verified on Rollup X and used on mainnet.

Source: [Primary evidence](https://www.gnosis.io/blog/building-one-ethereum-at-gnosis-chain), accessed 2026-12-02.

## Sources

- [Gnosis documents its network and xDAI gas token.](https://docs.gnosischain.com/about/specs/)
- [The Gnosis Fusaka specification lists EIP-7951.](https://github.com/gnosischain/specs/blob/master/network-upgrades/fusaka.md)
- [Gnosis describes the Falcon test network demo and its rollup migration.](https://www.gnosis.io/blog/building-one-ethereum-at-gnosis-chain)
- [Gnosis documents Safe and smart account infrastructure.](https://docs.gnosischain.com/technicalguides/account-abstraction/Safe%20and%20supported%20AA%20infra%20providers/)

## Watch List

- [Gnosis Network Specifications](https://github.com/gnosischain/specs/tree/master/network-upgrades): Review proposals for changes to native sender authorization.
