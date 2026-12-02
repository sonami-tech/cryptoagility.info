# Arbitrum One

## Rated Path

The rated path is a native ETH transfer from an ordinary Arbitrum One account. The account signs and pays gas using secp256k1 ECDSA. The P-256 contract verifier does not sign native transactions. EIP-7702 delegation leaves the original ECDSA key in control. An ERC-4337 contract wallet can require a post-quantum signature to spend, but a bundler still signs and pays for the outer transaction with ECDSA. Arbitrum has no native transaction type that lets a contract authorize its own fees.

## Approach

Offchain Labs publicly discussed proposing EIP-8130 Keystore Accounts to the Arbitrum DAO. The draft defines new account authorization rules and specifies how to use them with the separate EIP-8430 transaction type. A native rollout on Arbitrum One would need a DAO-approved ArbOS upgrade.

## Why This Level

Level 3 applies. Native transaction and fee authorization need a protocol change. Offchain Labs discussed Keystore Accounts, which pair with the proposed EIP-8430 transaction type. That discussion is a public path, but Arbitrum One has no proposal or commitment. Level None is the strongest alternative for that reason.

Stylus is the strongest case for Level 1, and it fails. Stylus runs compiled WASM, so a post-quantum verifier costs far less than in Solidity. A Stylus ML-DSA-44 check used about 180,000 gas on Arbitrum Sepolia, about 26 times the P-256 precompile. The best local Falcon-512 result was about 5 times P-256. The outer transaction still needs an ECDSA signature from a bundler, so the wallet's own rule does not authorize the fee. New Stylus activations are paused, and the proposed reopening needs an audit and a Foundation signature for each program. CKB passes the same test because its lock script authorizes the spend and the fee in one transaction. No live or proposed ArbOS post-quantum precompile was found.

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

> This proposal introduces a new [EIP-2718](https://eips.ethereum.org/EIPS/eip-2718) transaction type (`AA_TX_TYPE`)

Source: [EIP-8430: AA Transaction Type](https://eips.ethereum.org/EIPS/eip-8430), accessed 2026-11-30.

> Any new or upgraded code will require a new limited audit and activation signature.

Source: [Constitutional AIP: Stylus Activation Contract](https://forum.arbitrum.foundation/t/constitutional-aip-stylus-activation-contract/31605), accessed 2026-12-02.

The [Arbitrum Sepolia transaction](https://sepolia.arbiscan.io/tx/0xc5b6f4979bf1f6227a186a8f86f06d36af1bb39587f5f52769208a3d4f3c63b7) used 1,995,560 gas for a hybrid Safe setup and swap. A call trace puts 179,738 gas in the Stylus ML-DSA-44 verifier call. That is 8.6 times a 21,000-gas transfer, 60 times `ecrecover`, and 26 times the 6,900-gas P-256 precompile. Qanary's local Stylus measurements, with caching, are 35,583 gas for Falcon-512, 109,537 for ML-DSA-44, and 166,255 for ML-DSA-65. Activating a Stylus program costs at least 1,659,168 gas plus data fees. Falcon-512, ML-DSA, and XMSS signatures fit normal transaction limits, but larger SLH-DSA variants exceed the 8,192-byte ERC-7562 limit for a bundled operation. Accessed 2026-12-02.

## Sources

- [EIP-8430: AA Transaction Type](https://eips.ethereum.org/EIPS/eip-8430): Defines a new transaction type with fields for sender and fee-payer authorization.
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
- [Arbitrum Sepolia Stylus Wallet Transaction](https://sepolia.arbiscan.io/tx/0xc5b6f4979bf1f6227a186a8f86f06d36af1bb39587f5f52769208a3d4f3c63b7): Records a hybrid wallet operation that called a Stylus ML-DSA-44 verifier.
- [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337): Defines how a bundler submits wallet operations and is repaid for gas.
- [ArbWasm Precompile](https://github.com/OffchainLabs/nitro/blob/v3.12.4/precompiles/ArbWasm.go#L35-L64): Defines Stylus activation charges.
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

- Is an already active Stylus post-quantum verifier callable on Arbitrum One? A published address, activation receipt, and successful call would settle this.
- Will the DAO reopen Stylus activation, and will it keep the audit and Foundation signature requirements?
- Will Offchain Labs propose native sender and fee authorization that works without ECDSA?
