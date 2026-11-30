# Arbitrum One

## Rated Path

The rated path is an ordinary Arbitrum One transaction from an externally owned account. A secp256k1 ECDSA signature authorizes it. This is the default path that secures most user funds. Contracts can call a built-in P-256 verifier, and EIP-7702 lets an account delegate to contract code. These options do not replace the ECDSA key that signs native transactions.

## Approach

A new native scheme would need an ArbOS upgrade, which is Arbitrum's equivalent of a hard fork. For Arbitrum One, an ArbOS upgrade needs a constitutional DAO vote. No proposal to add a signature scheme exists. Offchain Labs has said it is reviewing whether to propose EIP-8130 native account abstraction to the DAO, and it calls this forward-looking and not a commitment. Outside the protocol, contract wallets can verify any scheme in Solidity or in compiled Stylus programs. New Stylus activations on Arbitrum One are paused.

## Why This Level

The design meets the None rule. The protocol has one fixed native scheme, and there is no official migration plan. The strongest case for Level 1 is the contract wallet path. An ML-DSA-44 wallet spent funds on Arbitrum One, but the Solidity bundle used about 1.4 million gas. Stylus verifiers are much cheaper in local and ApeChain tests, but there is no matched full-transaction proof on Arbitrum One. New Stylus programs also cannot be activated, and the proposed reopening would require an audit and a Foundation signature. The strongest case for Level 3 is the possible EIP-8130 proposal, but it is not filed, and its initial authenticator set has no post-quantum scheme.

## Evidence

> As a refresher, ArbOS upgrades get treated as Arbitrum's equivalent of a hard fork.

Source: [ArbOS 40 Callisto](https://docs.arbitrum.io/run-a-node/arbos-releases/arbos40), accessed 2026-11-30.

> For Arbitrum One and Nova, the ArbOS 40 "Callisto" upgrade required a governance vote to activate.

Source: [ArbOS 40 Callisto](https://docs.arbitrum.io/run-a-node/arbos-releases/arbos40), accessed 2026-11-30.

> Offchain is reviewing the prospect of proposing that the Arbitrum DAO adopt 8130 first

Source: [Offchain Labs Comment on Frame Transaction Breakout 2](https://github.com/ethereum/pm/issues/2191#issuecomment-5411174429), accessed 2026-11-30.

> You cannot activate new or expired Stylus contracts on Arbitrum One or Arbitrum Nova while the pause is in effect.

Source: [Temporary Pause on New Stylus Activations](https://docs.arbitrum.io/notices/stylus-activation-pause-notice), accessed 2026-11-30.

> It runs the full module stack on the Solidity ML-DSA-44 verifier while Stylus activations are paused.

Source: [Qanary Proof of Deployment](https://raw.githubusercontent.com/RaYYeR220/qanary/main/PROOF.md), accessed 2026-11-30.

## Sources

- [ArbOS 40 Callisto](https://docs.arbitrum.io/run-a-node/arbos-releases/arbos40): Documents EIP-7702 support, the hard-fork nature of ArbOS upgrades, and the governance vote requirement.
- [Arbitrum DAO Network Upgrades](https://docs.arbitrum.foundation/network-upgrades): Lists ArbOS activation dates and states that ArbOS upgrades need a constitutional AIP.
- [ArbOS 51 Dia](https://docs.arbitrum.io/run-arbitrum-node/arbos-releases/arbos51): Documents the P-256 verifier update for contracts. The link redirects to the `run-a-node` path.
- [Offchain Labs Comment on Frame Transaction Breakout 2](https://github.com/ethereum/pm/issues/2191#issuecomment-5411174429): Describes the possible EIP-8130 proposal and the AIP requirement for any Arbitrum One upgrade.
- [EIP-8130: Keystore Accounts](https://eips.ethereum.org/EIPS/eip-8130): Lists the initial authenticator set of secp256k1, P-256, passkeys, and Delegate.
- [Temporary Pause on New Stylus Activations](https://docs.arbitrum.io/notices/stylus-activation-pause-notice): Explains what the Stylus pause blocks and what still works.
- [Security Council Emergency Action on Stylus](https://forum.arbitrum.foundation/t/security-council-emergency-action-2-10-2026/31530): Records the reason for the pause and the parameter change that enforces it.
- [Constitutional AIP: Stylus Activation Contract](https://forum.arbitrum.foundation/t/constitutional-aip-stylus-activation-contract/31605): Proposes audit-gated activation with Foundation signatures. See also the [delay update](https://forum.arbitrum.foundation/t/constitutional-aip-stylus-activation-contract/31605/18).
- [Qanary Benchmarks](https://raw.githubusercontent.com/RaYYeR220/qanary/main/BENCHMARKS.md): Separates local Stylus verifier measurements, ApeChain estimates, and Solidity verifier costs.
- [Qanary Proof of Deployment](https://raw.githubusercontent.com/RaYYeR220/qanary/main/PROOF.md): Identifies the Solidity ML-DSA-44 wallet on Arbitrum One and the Stylus verifiers on ApeChain.
- [Arbitrum One Transaction Record](https://arbitrum.blockscout.com/api/v2/transactions/0xa1f717c83ee25aad554aac6b33fc4e5a868c8e8386d594ec464c9ab6182cd821): Gives 1,407,338 total gas for the ML-DSA-44 signed bundle, of which 2,109 is the Ethereum data component.
- [ZK-ACE](https://zkace.io/): Reports a pre-audit hash-based proof wallet on Arbitrum One with about 12.5 million gas for a live bundle.

## Watch List

- [Arbitrum DAO Network Upgrades](https://docs.arbitrum.foundation/network-upgrades): Check new ArbOS rows for signature, transaction type, or account abstraction changes.
- [Arbitrum Forum Proposals](https://forum.arbitrum.foundation/c/proposals/7.rss): Follow the feed for an EIP-8130, native account abstraction, or post-quantum AIP.
- [Nitro Releases](https://github.com/OffchainLabs/nitro/releases.atom): Follow the release feed for new verifiers, transaction types, or Stylus activation controls.
- [ArbOS Software Releases](https://docs.arbitrum.io/run-a-node/arbos-releases/overview): Check each new ArbOS page for signature verification changes.
- [Stylus Activation Contract AIP](https://forum.arbitrum.foundation/t/constitutional-aip-stylus-activation-contract/31605.rss): Follow the thread for the on-chain vote and the date activations reopen.
- [Frame Transaction Breakout Calls](https://github.com/ethereum/pm/issues?q=label%3AFrameTransactionBreakout): Look for Offchain Labs statements on EIP-8130 or EIP-8141 adoption.
- [EIP-8130 History](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8130.md.atom): Follow the feed for a post-quantum entry in the canonical authenticator set.
- [Qanary Repository](https://github.com/RaYYeR220/qanary): Check `PROOF.md` and `BENCHMARKS.md` for a Stylus verifier deployed on Arbitrum One and a full transaction measurement.

## Open Questions

- No full Stylus post-quantum wallet transaction exists on Arbitrum One, so the practical cost there is unknown. The cached and uncached Stylus figures come from a local node and from ApeChain.
- If activations reopen, they would need an audit and a Foundation signature. Offchain Labs calls gated activation the likely long-term path. It is unclear whether a Stylus verifier path can then count as permissionless.
- If the DAO adopts EIP-8130, Arbitrum One would gain native P-256 and passkey verifiers but no post-quantum scheme. It is unclear whether that adoption would count as an official migration plan.
- Already active Stylus programs keep running. It is unclear whether any audited post-quantum verifier was activated on Arbitrum One before the pause.
