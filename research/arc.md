# Arc

## Rated Path
The rated path is an ordinary Arc account sending native USDC and paying gas in USDC. The protocol uses a secp256k1 ECDSA signature for that transaction. Contract authorization, validator signatures, and bridge signatures are separate.

## Approach
Arc has built-in P-256 and SLH-DSA verifiers for contracts. Its roadmap points to EIP-8141 frame transactions for native signing. The draft adds a transaction type in which account code can approve execution and gas payment.

## Why This Level
Level 3 fits because the first rule that needs a new design is native transaction authorization. The EIP-8141 route that Arc names replaces the mandatory ECDSA sender check with a new transaction type and new rules for execution and fee approval. The live SLH-DSA verifier is the strongest case for Level 2, but it only checks signatures inside contracts. It does not authorize the outer transaction or pay its gas. EIP-7702 also leaves the original ECDSA key in control.

The strongest case for Level 1 is a live USDC vault that uses SLH-DSA alone for withdrawals. One withdrawal used 448,502 gas, and the built-in check starts at 230,000 gas. A Solidity check of the same scheme used about 2 million gas. The vault shows that one built-in scheme can protect contract funds, not that users can add any scheme at a similar cost.

## Evidence
> Native Arc transaction signatures will remain ECDSA-only for the near future.

Source: [Circle's Post-Quantum Security Roadmap, Section 3.1](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/PDFs/quantum_paper.pdf#page=5), accessed 2026-11-30.

> Arc supports post-quantum signatures today, with broader post-quantum protections in development.

Source: [Circle's Arc Mainnet Launch](https://www.circle.com/pressroom/circle-launches-arc-mainnet-an-economic-operating-system-for-the-internet), accessed 2026-11-30.

> Native wallet transaction signing is a future milestone and will likely implement EIP-8141 frame transactions once the EIP is finalized.

Source: [Arc Post-Quantum Security Roadmap](https://docs.arc.io/arc/concepts/post-quantum-security), accessed 2026-11-30.

> Adds a new transaction whose validity and gas payment can be defined abstractly.

Source: [EIP-8141, Abstract](https://eips.ethereum.org/EIPS/eip-8141#abstract), accessed 2026-11-30.

## Sources
- [Arc Wallet Integration](https://docs.arc.io/integrate/wallets.md): Arc's wallet guide names secp256k1 signing.
- [Arc EVM Differences](https://docs.arc.io/arc/references/evm-differences.md): Arc uses the Osaka EVM baseline and supports EIP-7702 delegation.
- [EIP-7702: Set Code for EOAs](https://eips.ethereum.org/EIPS/eip-7702): The specification retains secp256k1 for set-code transactions and uses the original key for delegation authorizations.
- [Circle's Post-Quantum Security Roadmap](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/PDFs/quantum_paper.pdf): Sections 3.1 and 3.4 separate native signing from smart account verification and explain how a bundler can submit a transaction for a smart account.
- [Circle's Whitepaper Announcement](https://community.arc.io/public/blogs/circles-post-quantum-security-roadmap-securing-blockchains-smart-contracts-and-digital-assets-for-the-quantum-era-2026-05-30): The announcement dates publication of the roadmap and describes its phases.
- [Circle's Arc Mainnet Launch](https://www.circle.com/pressroom/circle-launches-arc-mainnet-an-economic-operating-system-for-the-internet): The release confirms the public launch and USDC transaction fees.
- [Arc Post-Quantum Security Roadmap](https://docs.arc.io/arc/concepts/post-quantum-security): The roadmap names the live verifier and puts native signing in a later milestone.
- [EIP-8141: Frame Transaction](https://eips.ethereum.org/EIPS/eip-8141): The draft defines a new transaction type in which account code can approve a transaction.
- [Arc Precompile Registry](https://raw.githubusercontent.com/circlefin/arc-node/v0.8.6/crates/precompiles/src/precompile_provider.rs): The registry lists the P-256 and SLH-DSA contract verifiers.
- [Arc SLH-DSA Verifier Interface](https://raw.githubusercontent.com/circlefin/arc-node/v0.8.6/contracts/src/pq/IPQ.sol): The interface gives the gas formula and the 7,856-byte signature size.
- [Arc Node Changelog](https://raw.githubusercontent.com/circlefin/arc-node/v0.8.6/CHANGELOG.md): The release history documents verifier work but does not list a new native signing type.
- [Olinea Vault](https://raw.githubusercontent.com/thesithunyein/olinea/64fe3020e6d77a2b3725786d4b267b57fe1e7a66/README.md): The developers document a mainnet vault with no classical withdrawal key.
- [Arc Mainnet Vault Receipt](https://explorer.arc.io/api/v2/transactions/0x4f637edd2c27f0b2988e0c2cf62f833b215623a23cd624c7e7fa9b63e8320c43): The receipt shows a successful USDC release in an ordinary type 2 contract call and records its actual gas cost.
- [SKALE Solidity Verifier Benchmark](https://raw.githubusercontent.com/skalenetwork/slhdsa-solidity/44e2c6bb370cae8dd5a41e8ecc3ea97dc982ba4f/README.md): The developers measured a Solidity check of SLH-DSA-SHA2-128s in a local EVM test, not on Arc mainnet.

## Watch List
- [Arc Post-Quantum Security Roadmap](https://docs.arc.io/arc/concepts/post-quantum-security): Check the wallet signature row for a named native scheme, target fork, or testnet date.
- [Arc Node Releases](https://github.com/circlefin/arc-node/releases): Check release notes and linked changelogs for frame transactions, new verifiers, and fork activations.
- [Arc Wallet Integration](https://docs.arc.io/integrate/wallets.md): Check whether wallets can sign and submit a non-ECDSA native transaction.
- [Arc Blog](https://www.arc.io/blog): Check Arc Updates for signing trials, activation dates, and plans to move existing accounts.
- [EIP-8141 Commit History](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8141.md): Check changes to draft status, signature types, and custom verification limits.

## Open Questions
- Which schemes will Arc accept first for native signing, and when will users be able to test them?
- Can users move an existing Arc account off its ECDSA key without changing its address?
- Can a custom verifier for a scheme that Arc does not provide secure funds at a cost close to a built-in check?
