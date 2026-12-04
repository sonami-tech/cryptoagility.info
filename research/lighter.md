# Lighter

## Rated Path

The rated path is master authorization for Lighter Core balances, including transfers to another owner and approval of fees for an integrator with a different owner. An ordinary Ethereum wallet uses secp256k1 ECDSA as the master. Revocable Schnorr API keys can trade and authorize some withdrawals to the controlling address. The master can replace those keys.

## Approach

The Lighter EVM design identifies a master controller by domain and address. It lets an authenticated call from a contract on Lighter EVM provide master authorization. This lets an EVM-controlled account apply the contract's own signature rules.

## Why This Level

Level 3 fits. The first rule to redesign is Core master authorization. The account specification defines a separate controller in the Lighter EVM domain and authorizes it through calls. That changes what secures the balance. The strongest Level 2 case is live Schnorr support, but API keys grant limited authority and cannot replace the master for transfers to another owner. The live Ethereum smart-wallet route can change API keys and request secure withdrawals, but lacks fast withdrawals and transfers to another owner.

## Evidence

> Core therefore treats the same 20-byte address on Ethereum L1 and Lighter EVM as two distinct controllers.

Source: [Lighter Core Account Controllers](https://docs.lighter.xyz/evm/interop/accounts.md), accessed 2026-11-30.

> For directly signed Core withdrawals, `Withdraw` (`txType = 13`) to the controlling L1 address requires only the API-key signature.

Source: [Lighter Core Account Controllers](https://docs.lighter.xyz/evm/interop/accounts.md), accessed 2026-11-30.

> An EVM-controlled master account is indexed by `(Lighter EVM, address)`, where `address` may identify an EOA or a smart contract.

Source: [Lighter Core Account Controllers](https://docs.lighter.xyz/evm/interop/accounts.md#evm-controlled-accounts), accessed 2026-11-30.

> The authenticated caller provides master authorization, so a separate ECDSA signature is unnecessary.

Source: [Lighter Core Account Authorization](https://docs.lighter.xyz/evm/interop/accounts#master-authorization), accessed 2026-11-30.

> They do not provide a method for transferring funds to another Lighter account owner.

Source: [Multi-Signature and Smart Wallets](https://docs.lighter.xyz/developers/integration-guides/multi-signature-wallets), accessed 2026-11-30.

> Transfers to another L1 owner, fast withdrawals, approving an integrator with fees

Source: [Lighter API Key Permissions](https://docs.lighter.xyz/developers/integration-guides/api-keys.md#permissions), accessed 2026-11-30. The guide lists these among the actions an API key cannot authorize alone.

## Sources

- [Lighter Core Account Controllers](https://docs.lighter.xyz/evm/interop/accounts.md): Specifies the domain in the account model and which withdrawals require master approval.
- [Lighter Core Mainnet Announcement](https://x.com/Lighter_xyz/status/1973508660061180363): Identifies the production Core deployment.
- [WASM Signer Guide](https://docs.lighter.xyz/developers/reference/wasm-signer): Lists the Core actions that require an Ethereum wallet signature.
- [Lighter Signer Source](https://raw.githubusercontent.com/elliottech/lighter-go/main/signer/key_manager.go): Implements Schnorr for delegated API keys.
- [Multi-Signature and Smart Wallets](https://docs.lighter.xyz/developers/integration-guides/multi-signature-wallets): Describes the Ethereum contract route and its limits.
- [Priority Transactions](https://docs.lighter.xyz/developers/reference/priority-transactions): Explains Ethereum calls for key changes and withdrawals.
- [Axiom Lighter EVM Announcement](https://www.axiom.xyz/blog/lighter-evm-devnet): Documents the EVM rollout design, Ethereum fork target, and path to mainnet.
- [Lighter API Key Permissions](https://docs.lighter.xyz/developers/integration-guides/api-keys.md#permissions): Lists same-owner transfers and the operations that still need the master key.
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
