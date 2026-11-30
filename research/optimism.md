# Optimism

## Rated Path

The rated path is an ordinary OP Mainnet transaction from an externally owned account. A secp256k1 ECDSA signature authorizes it. This is the default path that secures most user funds. Contracts can call a built-in P-256 verifier, and EIP-7702 lets an account delegate to contract code. These options do not replace the ECDSA key that signs native transactions.

## Approach

OP Labs plans to add new schemes through OP Stack hard forks that governance approves. Its roadmap has users delegate their accounts to smart accounts that verify post-quantum signatures, and later ends raw ECDSA account transactions. It has not chosen a post-quantum scheme. A separate design proposal would adopt EIP-8130 in a named hard fork, with native P-256 and passkey verifiers. That proposal has no fork or schedule, and its client switches closed without merging.

## Why This Level

The design meets the Level 3 rule. The protocol has one fixed native scheme, a new algorithm needs a hard fork, and OP Labs has published a migration plan. The strongest case for Level 1 is the contract wallet path. Anyone can deploy an ERC-4337 wallet with a custom verifier, and a hash-based proof wallet has run on OP Mainnet. Its live bundle used about 11 million gas, so the cost is not practical. The strongest case for Level 2 is the EIP-8130 proposal, which would add native P-256 and passkey verifiers. It is not scheduled or built into the clients.

## Evidence

> The good news: the OP Stack is already architected to swap in new signature schemes via hardforks.

Source: [A Post-Quantum Roadmap for OP Stack Chains](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain), accessed 2026-11-30.

> OP Labs is committing to a 10‑year timeline to deprecate ECDSA‑based externally owned accounts (EOAs) on OP Mainnet and across OP Stack chains, subject to governance approval.

Source: [A Post-Quantum Roadmap for OP Stack Chains](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain), accessed 2026-11-30.

> The specific post‑quantum signature scheme is not yet decided.

Source: [A Post-Quantum Roadmap for OP Stack Chains](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain), accessed 2026-11-30.

> We propose that the OP Stack adopt 8130 as an L2 protocol feature in a hardfork.

Source: [Adopt EIP-8130 on the OP Stack, Design Doc Patch](https://patch-diff.githubusercontent.com/raw/ethereum-optimism/design-docs/pull/378.patch), accessed 2026-11-30.

> All three return `false` unconditionally.

Source: [Optimism PR 22023: EIP-8130 Fork Toggles](https://github.com/ethereum-optimism/optimism/pull/22023), accessed 2026-11-30.

## Sources

- [A Post-Quantum Roadmap for OP Stack Chains](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain): States the ten-year plan to retire ECDSA accounts, the hard-fork rollout, and that no scheme is chosen.
- [Adopt EIP-8130 on the OP Stack, Design Doc Patch](https://patch-diff.githubusercontent.com/raw/ethereum-optimism/design-docs/pull/378.patch): Specifies the proposed hard-fork adoption and the initial verifier set of secp256k1, P-256, WebAuthn passkeys, and Delegate. See also the [pinned file](https://github.com/ethereum-optimism/design-docs/blob/472f2c909c865f35a44462cb3683fba37688d704/protocol/adopt-eip-8130-on-op-stack.md).
- [Design Docs PR 378](https://github.com/ethereum-optimism/design-docs/pull/378): Records the review of the adoption proposal, which is still open and unmerged.
- [Optimism PR 22023: EIP-8130 Fork Toggles](https://github.com/ethereum-optimism/optimism/pull/22023): Shows that inactive EIP-8130 client switches closed without merging.
- [OP Stack Specs PR 924: EIP-8130 Spec](https://github.com/ethereum-optimism/specs/pull/924): Records an open experimental specification that assigns EIP-8130 to no network upgrade.
- [EIP-8130: Keystore Accounts](https://eips.ethereum.org/EIPS/eip-8130): Defines the canonical authenticator set and how new algorithms would join it.
- [Upgrade 19: Karst Hard Fork](https://docs.optimism.io/notices/archive/upgrade-19): Gives the P-256 verifier charge change from 3,450 to 6,900 gas.
- [OP Mainnet Superchain Registry Config](https://raw.githubusercontent.com/ethereum-optimism/superchain-registry/main/superchain/configs/mainnet/op.toml): Records the Isthmus and Karst activation times on OP Mainnet.
- [OP Stack Precompiles Specification](https://specs.optimism.io/protocol/precompiles.html): Describes the P-256 verifier that contracts can call and its Fjord origin.
- [Optimism Brings Ethereum's Pectra Upgrade to the Superchain](https://optimism.io/blog/optimism-brings-ethereum-s-pectra-upgrade-to-the-superchain): Announces Isthmus and EIP-7702 account delegation on OP Mainnet.
- [Upgrade 22 Notice](https://docs.optimism.io/notices/upgrade-22.md): Shows that the next scheduled hard fork, Lagoon, contains no signature changes.
- [ZK-ACE](https://zkace.io/): Reports a pre-audit hash-based proof wallet on OP Mainnet and its live bundle gas.

## Watch List

- [A Post-Quantum Roadmap for OP Stack Chains](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain): Check the page's modified date and text for a chosen scheme, migration tooling, or a changed deadline.
- [Design Docs Pull Requests](https://github.com/ethereum-optimism/design-docs/pulls): Check whether PR 378 merges or closes, and look for new post-quantum or account abstraction design docs.
- [OP Stack Experimental Specs](https://github.com/ethereum-optimism/specs/tree/main/specs/experimental): Look for an EIP-8130 or signature-scheme spec and its assignment to a named hard fork.
- [Optimism Network Notices](https://docs.optimism.io/notices): Check each upgrade notice for new transaction types, verifiers, or signature rules.
- [Optimism Releases](https://github.com/ethereum-optimism/optimism/releases.atom): Follow the release feed for fork toggles or verifier code in op-node, op-reth, and kona.
- [Optimism Upgrade Proposals](https://gov.optimism.io/c/elected-reps/upgrade-proposals/47.rss): Follow the feed for governance votes on a hard fork that adds a scheme or retires ECDSA accounts.
- [EIP-8130 History](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8130.md.atom): Follow the feed for changes to the canonical authenticator set, such as a post-quantum entry.

## Open Questions

- The adoption design doc predates the split of EIP-8130 into a Keystore and a separate transaction type proposal. It is unclear which proposal the OP Stack would adopt.
- EIP-8130 says chains other than a base layer may extend the authenticator set through a companion standard. The OP design doc calls extra verifiers out of spec. It is unclear whether a new scheme on OP Mainnet would always need a hard fork under that model.
- The design doc and the specification PR remain open, while the client switches closed unmerged. It is unclear whether this open specification work counts as active development of a new native scheme.
- The roadmap does not say whether EIP-7702 delegated accounts can remove the original ECDSA key before the planned protocol enforcement.
