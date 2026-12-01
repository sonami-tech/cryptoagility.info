# Unichain

## Rated Path

The rated path is an ordinary base-layer transfer of ETH on Unichain. The protocol recovers the sender from a secp256k1 ECDSA signature and charges that sender for gas. A contract wallet can check a different signature, but that does not authorize the outer transaction.

## Approach

Unichain follows Superchain upgrades. OP Labs proposes first moving users to smart accounts, then changing the protocol to retire raw ECDSA transactions. An OP Stack design draft proposes a new account abstraction transaction with its own sender and payer authorization.

## Why This Level

Level 3 fits because the first rule that needs a new design is native transaction authorization. The OP Stack draft introduces a new transaction type with separate sender and payer checks. The strongest case for Level 2 is that Safe and Calibur support passkeys, but the P-256 verifier serves contracts only. EIP-7702 delegation also leaves the original ECDSA key in control.

## Evidence

> The good news: the OP Stack is already architected to swap in new signature schemes via hardforks.

Source: [OP Labs Post-Quantum Roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain), accessed 2026-11-30.

> Unichain remains a Stage 1 rollup with permissionless fault proofs, and contract upgrades sit under Optimism Governance and the Security Council, as they do today.

Source: [Unichain OP Enterprise Announcement](https://blog.uniswap.org/unichain-is-upgrading-to-op-enterprise), accessed 2026-11-30.

> The `P256VERIFY` precompile performs signature verification for the secp256r1 elliptic curve.

Source: [OP Stack Precompile Specification](https://specs.optimism.io/protocol/precompiles.html), accessed 2026-11-30.

> the new AA transaction type

Source: [OP Stack Account Abstraction Design Draft](https://raw.githubusercontent.com/ethereum-optimism/design-docs/472f2c909c865f35a44462cb3683fba37688d704/protocol/adopt-eip-8130-on-op-stack.md), accessed 2026-11-30.

> superchain_time = 0

Source: [Unichain Mainnet Registry](https://raw.githubusercontent.com/ethereum-optimism/superchain-registry/main/superchain/configs/mainnet/unichain.toml), accessed 2026-11-30.

> This fee is charged from the L2 transaction-sender ETH balance, and collected into the L1 Fee Vault.

Source: [OP Stack Execution Fees](https://specs.optimism.io/protocol/exec-engine.html#l1-cost-fees-l1-fee-vault), accessed 2026-11-30.

## Sources

- [Unichain Mainnet Announcement](https://blog.uniswap.org/unichain-mainnet-is-here): Uniswap Labs describes Unichain and its OP Stack foundation.
- [Unichain Mainnet Registry](https://raw.githubusercontent.com/ethereum-optimism/superchain-registry/main/superchain/configs/mainnet/unichain.toml): The config records Optimism governance and the chain's fork settings.
- [Unichain OP Enterprise Announcement](https://blog.uniswap.org/unichain-is-upgrading-to-op-enterprise): Uniswap Labs explains who governs Unichain contract upgrades.
- [OP Stack Precompile Specification](https://specs.optimism.io/protocol/precompiles.html): The specification defines P-256 verification as a built-in contract call.
- [Karst Upgrade Notice](https://docs.optimism.io/notices/upgrade-19): The notice names Unichain and gives the P-256 verification cost of 6,900 gas.
- [Unichain Account Abstraction Tools](https://developers.uniswap.org/docs/unichain/tools/account-abstraction): Uniswap lists Safe support on Unichain.
- [Safe Passkey Guide](https://docs.safe.global/advanced/passkeys/passkeys-safe): Safe explains how passkey signers use a built-in verifier or a contract fallback.
- [Uniswap Smart Wallet Deployments](https://developers.uniswap.org/docs/protocols/smart-wallet/deployments): Uniswap lists the Calibur deployment on Unichain.
- [Calibur Alternative Signers](https://developers.uniswap.org/docs/protocols/smart-wallet/concepts/alternative-signers): The guide describes wallet-level P-256 and WebAuthn signers.
- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702): The specification defines delegation authorized by the original account key.
- [OP Labs Post-Quantum Roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain): OP Labs proposes smart-account migration followed by a protocol change for participating chains.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo measures the cost of a Solidity P-256 signature check separately from a full wallet operation.
- [OP Stack Account Abstraction Design Draft](https://raw.githubusercontent.com/ethereum-optimism/design-docs/472f2c909c865f35a44462cb3683fba37688d704/protocol/adopt-eip-8130-on-op-stack.md): Describes a new transaction type and its sender and payer validation rules.
- [OP Stack Execution Fees](https://specs.optimism.io/protocol/exec-engine.html#fees): Specifies the existing fee rules for sequenced transactions.

## Watch List

- [Optimism Governance Forum](https://gov.optimism.io/): Search upgrade proposals for post-quantum signing and explicit Unichain coverage.
- [OP Stack Specifications](https://specs.optimism.io/): Compare fork specifications for new transaction validation rules and a transition off ECDSA.
- [Unichain Registry History](https://github.com/ethereum-optimism/superchain-registry/commits/main/superchain/configs/mainnet/unichain.toml): Check config changes for a named migration fork and its activation.
- [Calibur Releases](https://github.com/Uniswap/calibur/releases): Read release notes for additional wallet signers and changes to key authority.

## Open Questions

- Which approved upgrade will name Unichain and specify activation?
- How will the migration remove the original ECDSA key's protocol authority?
