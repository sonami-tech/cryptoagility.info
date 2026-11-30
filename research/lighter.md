# Lighter

## Rated Path
The rated path is master authorization for Lighter Core balances. An ordinary Ethereum wallet uses secp256k1 ECDSA to manage API keys and transfer funds to another owner. Revocable Schnorr API keys handle trading and do not replace the master key.

## Approach
The Lighter EVM design lets a contract control a Core account through calls from its own domain. This creates a separate account controller rather than changing the signing rules of an existing L1-controlled account. A contract can choose its own verifier, including the P-256 check in the EVM fork targeted by the design.

## Why This Level
Level 3 fits the ordinary Core path: one fixed master signing scheme and a protocol upgrade path to contract control. An Ethereum smart wallet can already control a limited L1 path for secure withdrawals and key changes. It cannot make fast withdrawals or transfers to another owner through that path. Ethereum's P-256 check costs 6,900 gas before the rest of the withdrawal, so it is evidence for a specific verifier, not proof of a practical general path for Level 1.

## Evidence
> An EVM-controlled master account is indexed by `(Lighter EVM, address)`, where `address` may identify an EOA or a smart contract.

Source: [Lighter Core Account Controllers](https://docs.lighter.xyz/evm/interop/accounts.md#evm-controlled-accounts), accessed 2026-11-30.

> The authenticated caller provides master authorization, so a separate ECDSA signature is unnecessary.

Source: [Lighter Core Account Authorization](https://docs.lighter.xyz/evm/interop/accounts#master-authorization), accessed 2026-11-30.

> They do not provide a method for transferring funds to another Lighter account owner.

Source: [Multi-Signature and Smart Wallets](https://docs.lighter.xyz/developers/integration-guides/multi-signature-wallets), accessed 2026-11-30.

## Sources
- [Lighter Core Mainnet Announcement](https://x.com/Lighter_xyz/status/1973508660061180363): Identifies the production Core deployment.
- [WASM Signer Guide](https://docs.lighter.xyz/developers/reference/wasm-signer): Lists the Core actions that require an Ethereum wallet signature.
- [Lighter Signer Source](https://raw.githubusercontent.com/elliottech/lighter-go/main/signer/key_manager.go): Implements Schnorr for delegated API keys.
- [Multi-Signature and Smart Wallets](https://docs.lighter.xyz/developers/integration-guides/multi-signature-wallets): Describes the Ethereum contract route and its limits.
- [Priority Transactions](https://docs.lighter.xyz/developers/reference/priority-transactions): Explains Ethereum calls for key changes and withdrawals.
- [Axiom Lighter EVM Announcement](https://www.axiom.xyz/blog/lighter-evm-devnet): Documents the EVM rollout design, Ethereum fork target, and path to mainnet.
- [Lighter Core Accounts](https://docs.lighter.xyz/evm/interop/accounts): Defines contract control and separates master and API-key authority.
- [Lighter EVM Changelog](https://docs.lighter.xyz/evm/changelog.md): Records releases and changes to Core account interoperability.
- [EIP-7951](https://eips.ethereum.org/EIPS/eip-7951): Defines P-256 contract verification and its gas cost.

## Watch List
- [Lighter EVM Changelog](https://docs.lighter.xyz/evm/changelog.md): Check release entries for production account control and withdrawal support.
- [Lighter Contracts](https://github.com/elliottech/lighter-contracts): Check tags and changes to bridge authorization and escape paths.
- [Lighter Core Accounts](https://docs.lighter.xyz/evm/interop/accounts.md): Compare controller, transfer, and migration rules.
- [Axiom Blog](https://www.axiom.xyz/blog): Check for activation announcements and cost measurements.

## Open Questions
- Can an existing Core account change its controlling domain without withdrawing and depositing again?
- What is the full cost of a custom-signature spend, including withdrawal and recovery when the sequencer is unavailable?
