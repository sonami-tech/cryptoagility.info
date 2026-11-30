# Base

## Rated Path
The rated path is the externally owned account (EOA) on Base mainnet. Base is an OP Stack rollup on Ethereum, and its execution layer authorizes every ordinary transaction with a secp256k1 ECDSA signature. EIP-7702 delegation arrived with the Isthmus upgrade, but the original ECDSA key keeps control of a delegated account. The P-256 verifier is a precompile that contracts call. It does not authorize transactions, so it is not a second native scheme. This file rates user accounts only. Sequencer, bridge, and upgrade keys are out of scope.

## Approach
Base adds protocol features through its own named network upgrades, which are hard forks of the Base chain. The planned Everest upgrade adds Base Transactions (EIP-8430), a new transaction type whose authentication field carries an authenticator selector. The specification accepts only native secp256k1. The format leaves room for other authenticators later, but a new scheme would still need a further upgrade to enable it. An earlier design (EIP-8130) used an onchain Keystore with P-256 and WebAuthn authenticators. Base tested it only behind a genesis-only test gate called Zenith and then removed it from the client. Base leadership has named quantum security as a priority and calls Everest groundwork, but no post-quantum scheme or date is chosen. Until then, contract wallets can verify any scheme in EVM code. A SPHINCS+C10 wallet is deployed on Base mainnet.

## Why This Level
Base meets the Level 3 rule in `src/data/status.ts`: the protocol has one fixed native scheme, a new algorithm needs a fork, and a plan exists. The plan is the Everest transaction format, whose authenticator selector is the stated hook for richer authentication, together with leadership's stated quantum priority. No second native scheme is active on Base mainnet or Base Sepolia.

The strongest case for None is that the plan is thin. The only post-quantum statement found is in a press interview, the official Everest and Base Transactions pages do not mention post-quantum schemes, and the Keystore path that the original announcement called "Quantum Ready" was removed. The strongest case for Level 1 is the deployed SPHINCS+C10 contract wallet at about 229,000 gas for wallet validation. That cost is far lower than Solidity lattice verifiers, but the project states that no on-chain wallet holds funds and that the external audit is not finished.

## Evidence
> `address(1)` is the selector for native secp256k1 authentication, and the only accepted authenticator.

Source: [Base Transactions](https://docs.base.org/specifications/base-transactions), accessed 2026-11-30.

> The wire format is designed so that richer authentication can be added later without a new transaction type.

Source: [EIP-8430: AA Transaction Type](https://eips.ethereum.org/EIPS/eip-8430), accessed 2026-11-30.

> Removes the EIP-8130 Keystore. Only the Zenith testing gate (genesis-only, never scheduled on a live network) enabled it, so it is dead code on every live chain.

Source: [base/base PR #6635: remove the Keystore](https://github.com/base/base/pull/6635), accessed 2026-11-30.

> PQ1's contracts are deployed on Base mainnet and verify a real 4,008-byte SPHINCS+C10 signature for about 229,000 gas.

Source: [25 quantum-wallet myths, answered from the source code](https://freedomfactory.io/learn/25-quantum-wallet-myths-answered/), accessed 2026-11-30.

## Sources
- [Native Account Abstraction](https://www.base.org/blog/native-account-abstraction): Base first announced EIP-8130 for the Cobalt upgrade, listed "Quantum Ready" key rotation and multiple authentication schemes, and introduced the Vibenet devnet.
- [Introducing Base Cobalt](https://www.base.org/blog/cobalt): Cobalt shipped Validity Transactions and B20 changes and lists Base Transactions as future work.
- [Everest](https://docs.base.org/upgrades/everest/overview): Everest adds Base Transactions (EIP-8430).
- [Upgrades](https://docs.base.org/upgrades/overview): Base ships changes through named network upgrades with separate Sepolia and Mainnet activations.
- [Base Transactions](https://docs.base.org/specifications/base-transactions): The type `0x79` format accepts only the native secp256k1 authenticator and separates EIP-8430 from the EIP-8130 Keystore.
- [EIP-8430: AA Transaction Type](https://eips.ethereum.org/EIPS/eip-8430): The draft defines the authenticator selector and reserved account-change types as extension points.
- [EIP-8130: Keystore Accounts](https://eips.ethereum.org/EIPS/eip-8130): The draft Keystore authorizes actors through authenticator contracts, including P-256, and expects the authenticator set to grow to post-quantum schemes.
- [base/base PR #5366](https://github.com/base/base/pull/5366): The merged change kept the Keystore, including P-256 authenticators, behind the genesis-only Zenith gate and tested P-256 senders at Zenith.
- [base/base PR #6635](https://github.com/base/base/pull/6635): The merged change removed the Keystore and the P-256, WebAuthn, and delegate authenticators, leaving secp256k1-only authorization.
- [Cointelegraph interview with Jesse Pollak on Base quantum security](https://cointelegraph.com/interview/base-quantum-security-2027-priority-regulators-warn-risks): In an interview, Jesse Pollak calls Everest a framework for future wallet security and says Base has no timeline beyond a priority year. This is a secondary source.
- [Precompiles](https://docs.base.org/base-chain/specs/protocol/execution/evm/precompiles): Base specifies the P256VERIFY precompile that contracts can call.
- [Optimism Brings Ethereum's Pectra Upgrade to the Superchain](https://optimism.io/blog/optimism-brings-ethereum-s-pectra-upgrade-to-the-superchain): The Isthmus hardfork brought EIP-7702 to Base and other OP Stack chains.
- [25 quantum-wallet myths, answered from the source code](https://freedomfactory.io/learn/25-quantum-wallet-myths-answered/): SPHINCS+C10 wallet contracts are deployed on Base mainnet, with 229,399 gas for `validateUserOp` and 179,189 gas for the verifier alone in tests.

## Watch List
- [Base upgrades](https://docs.base.org/upgrades/overview): Check Everest activation dates and any new upgrade that lists a non-secp256k1 authenticator or post-quantum scheme.
- [Base Transactions spec](https://docs.base.org/specifications/base-transactions): Check the Authentication section for authenticators other than `address(1)`.
- [EIP-8430 commit history](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8430.md): Watch for new authenticator selectors, account-change types, or status changes.
- [EIP-8130 commit history](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8130.md): Watch for post-quantum entries in the canonical authenticator set and for any return of the Keystore to a Base upgrade.
- [base/base releases](https://github.com/base/base/releases): Check release notes for new authenticators, new upgrade gates, or post-quantum verifier precompiles.
- [Base blog feed](https://www.base.org/blog/rss.xml): Watch for posts that name a post-quantum scheme, a devnet, or an activation date.

## Open Questions
- Does the Everest framework lead to an official plan for a second native scheme, or does the Keystore removal leave the rated path without a Level 3 migration plan?
- The original announcement said EIP-8130 would launch in Cobalt. Cobalt shipped without it, and the client then removed the Keystore. No official post explains the change.
- It is not known whether Base will adopt Ethereum's EIP-8141 frame transactions or any Ethereum post-quantum precompiles. Cobalt mentions only a subset of Glamsterdam features.
- The SPHINCS+C10 wallet cost is low enough to argue for Level 1, but the project says no on-chain wallet holds funds and its external audit is not finished. Decide whether an unaudited, unused deployment counts.
