# Base

## Rated Path
The rated path is an ordinary account that holds ETH on Base, an OP Stack rollup. The protocol uses secp256k1 ECDSA to identify the sender that pays for a normal transfer. EIP-7702 lets the account delegate code, but the original key can still spend.

## Approach
Base ships named network upgrades. The Everest specification introduces Base Transactions (EIP-8430) with separate sender and fee-payer authorization fields. It accepts only secp256k1 and leaves a selector for later authenticators. Base tested the separate EIP-8130 Keystore and its P-256 authenticator behind a genesis-only test gate, then removed that code.

## Why This Level
Level 3 fits. The first change is a new native transaction format. The Base Transactions specification puts the authentication selector in type `0x79`, not in the live transaction format. It does not specify a live way for another key to spend ETH and pay fees without secp256k1. Base announced post-quantum account authentication in its original design. The Keystore removal did not make the Everest selector an active path.

The strongest case for Level 2 is the Everest selector. It could let a later scheme reuse `0x79`, but that is not a live spend and fee rule. The P-256 precompile is for contracts, and EIP-7702 keeps the old key in control.

## Evidence
> `address(1)` is the selector for native secp256k1 authentication, and the only accepted authenticator.

Source: [Base Transactions](https://docs.base.org/specifications/base-transactions), accessed 2026-11-30.

> The wire format is designed so that richer authentication can be added later without a new transaction type.

Source: [EIP-8430: AA Transaction Type](https://eips.ethereum.org/EIPS/eip-8430), accessed 2026-11-30.

> Removes the EIP-8130 Keystore. Only the Zenith testing gate (genesis-only, never scheduled on a live network) enabled it, so it is dead code on every live chain.

Source: [base/base PR #6635: remove the Keystore](https://github.com/base/base/pull/6635), accessed 2026-11-30.

> PQ1's contracts are deployed on Base mainnet and verify a real 4,008-byte SPHINCS+C10 signature for about 229,000 gas.

Source: [25 quantum-wallet myths, answered from the source code](https://freedomfactory.io/learn/25-quantum-wallet-myths-answered/), accessed 2026-11-30.

> Key rotation and multiple authentication schemes allow users to upgrade to post quantum authentication.

Source: [Native Account Abstraction](https://www.base.org/blog/native-account-abstraction), accessed 2026-11-30.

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
- Will an upgrade let a new authenticator spend ETH and pay fees without the old key?
- The original announcement said EIP-8130 would launch in Cobalt. Cobalt shipped without it, and the client then removed the Keystore. No official post explains the change.
- It is not known whether Base will adopt Ethereum's EIP-8141 frame transactions or any Ethereum post-quantum precompiles. Cobalt mentions only a subset of Glamsterdam features.
- Can a custom verifier authorize an independent, self-funded ETH payment at an affordable fee under heavy demand?
