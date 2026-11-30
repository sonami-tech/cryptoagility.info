# Upstream Watch List

Many chains inherit their signing rules from a shared upstream project. Check each source here once per update. When it changes, review every chain listed for it. Chain-specific sources stay in each chain's own Watch List.

## Ethereum and the EVM

Chains: every EVM chain in `src/data/ecosystems.json`, including Ethereum, its rollups, BNB Smart Chain, TRON, and the EVM paths of other chains.

- [EIPs Commit Feed](https://github.com/ethereum/EIPs/commits/master/EIPS.atom): New or changed EIPs for signature verifiers, account abstraction, and new transaction types, such as EIP-7951, EIP-8130, EIP-8141, and EIP-8355.
- [RIPs Commit Feed](https://github.com/ethereum/RIPs/commits/master.atom): Rollup proposals for verifiers that rollups may adopt before Ethereum does.
- [Ethereum Foundation Blog Feed](https://blog.ethereum.org/en/feed.xml): Fork announcements and the post-quantum roadmap series.
- [Post-Quantum Ethereum](https://pq.ethereum.org/): The Ethereum post-quantum roadmap and its status.

## OP Stack

Chains: Optimism, Base, Unichain, World Chain, X Layer, Mantle, Quant Fusion. Check each chain's own file to see whether it follows Superchain upgrades.

- [OP Stack Specs Commit Feed](https://github.com/ethereum-optimism/specs/commits/main.atom): Specification changes for verifiers and transaction formats.
- [OP Stack Design Docs Commit Feed](https://github.com/ethereum-optimism/design-docs/commits/main.atom): Design proposals, such as adopting EIP-8130 on the OP Stack.
- [Superchain Upgrade Schedule Feed](https://github.com/ethereum-optimism/superchain-registry/commits/main/superchain/configs/mainnet/superchain.toml.atom): Hard fork dates that chains following Superchain upgrades inherit.

## Cosmos SDK

Chains: Cosmos Hub, Cronos POS, Cronos EVM, Celestia, Injective, Sei, ASI Alliance (Fetch.ai), GateChain, Stable.

- [Cosmos SDK Releases](https://github.com/cosmos/cosmos-sdk/releases.atom): New account key types and changes to signature checks.
- [Cosmos EVM Releases](https://github.com/cosmos/evm/releases.atom): Verifier and transaction changes for Cosmos chains with an EVM.

## Avalanche

Chains: Avalanche C-Chain, Flare, Kite.

- [ACPs Commit Feed](https://github.com/avalanche-foundation/ACPs/commits/main.atom): Avalanche Community Proposals for verifiers and account changes.
- [AvalancheGo Releases](https://github.com/ava-labs/avalanchego/releases.atom): Network upgrades that activate those proposals.

## Polygon Bor

Chains: Polygon PoS, Shibarium.

- [Bor Releases](https://github.com/0xPolygon/bor/releases.atom): Client changes that add verifiers or change transaction signing.

## Arbitrum Nitro

Chains: Arbitrum One, World Mobile Token.

- [Nitro Releases](https://github.com/OffchainLabs/nitro/releases.atom): ArbOS and Stylus changes that affect verification cost or signing.

## Bitcoin

Chains: Bitcoin, Litecoin, Dogecoin, Bitcoin Cash, Bitcoin SV. Derived chains often follow Bitcoin proposals.

- [BIPs Commit Feed](https://github.com/bitcoin/bips/commits/master.atom): Bitcoin Improvement Proposals for new output types and signature schemes, such as BIP-360.

## Stellar

Chains: Stellar, Pi Network.

- [Stellar Core Protocol Feed](https://github.com/stellar/stellar-protocol/commits/master/core.atom): Core Advancement Proposals for new signer types and verifiers.

## Polkadot SDK

Chains: Polkadot, Bittensor.

- [Polkadot SDK Releases](https://github.com/paritytech/polkadot-sdk/releases.atom): Runtime and signature changes in the shared framework.

## Standards

Chains: all.

- [NIST Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography): Final standards, such as FIPS 206 (FN-DSA). Several chain roadmaps wait on these standards.
