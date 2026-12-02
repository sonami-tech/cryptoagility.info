# Stable

## Rated Path
The documented user path is a standard Ethereum account that sends transactions and pays gas in USDT0. It uses secp256k1 ECDSA. Stable exposes bank operations through a contract interface, but the reviewed sources do not establish a separate non-EVM user signer.

## Approach
EIP-7702 lets an account run delegated code without removing the original signing key. Separate smart wallets can use P-256. To include the wallet call, the EVM still requires a fee-paying transaction signed under its existing rules.

## Why This Level
None fits the documented EVM path. Stable rejects ordinary Cosmos SDK transactions before it checks the signature, so the Cosmos SDK key types do not apply. Stable's roadmap, governance proposals, and bundled changelogs through v1.11.0 show no new native signer. The strongest case for Level 2 is P-256, but the built-in verifier is for contracts and does not authorize a native sender.

## Evidence
> EIP-7702 does not introduce a new signing scheme.

Source: [Stable EIP-7702 Guide](https://docs.stable.xyz/en/explanation/eip-7702), accessed 2026-11-30.

> Both are deployed on Stable, along with the Daimo P-256 verifier that the signer configuration points to for signature checks.

Source: [Stable Wallets: Safe](https://docs.stable.xyz/en/reference/wallets#safe), accessed 2026-11-30.

> This enables smart contracts to verify signatures from WebAuthn authenticators, secure hardware modules, and other systems using the P-256 curve.

Source: [Cosmos EVM P-256 Reference](https://docs.cosmos.network/evm/next/documentation/smart-contracts/precompiles/p256), accessed 2026-11-30.

> An account on Stable is a standard Ethereum EOA

Source: [Stable Accounts Overview](https://docs.stable.xyz/en/explanation/accounts-overview), accessed 2026-11-30.

> Stable does not currently support building from source.

Source: [Stable Node Installation](https://docs.stable.xyz/en/how-to/install-node#installation-method), accessed 2026-11-30.

> Remove ante handler to allow only evm tx and disable sdk tx.

Source: [Stable v1.10.0 Mainnet Release, Bundled Changelog](https://stable-data-dist.s3.us-east-1.amazonaws.com/mainnet/binary/stabled-1.10.0-linux-amd64-mainnet.tar.gz), accessed 2026-12-02. On v1.10.0 mainnet, a simulated `MsgSend` returned "Cosmos SDK transaction is rejected: invalid type" for Ed25519, P-256, and secp256k1 keys. No transaction was broadcast.

## Sources
- [Stable Mainnet Launch](https://blog.stable.xyz/the-payment-rail-for-stablecoins-now-live): Describes Stable's payment chain.
- [Mainnet EVM Parameters](https://stable-rest.publicnode.com/cosmos/evm/vm/v1/params): Lists permissionless contract creation and the active P-256 precompile address.
- [Cosmos EVM P-256 Reference](https://docs.cosmos.network/evm/next/documentation/smart-contracts/precompiles/p256): Defines the built-in contract verifier interface.
- [Stable Wallets](https://docs.stable.xyz/en/reference/wallets): Documents separate Safe accounts and their passkey verifier.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Reports verification gas for the Solidity implementation.
- [Stable EIP-7702 Guide](https://docs.stable.xyz/en/explanation/eip-7702): Explains why delegation does not replace the original key.
- [Stable Technical Roadmap](https://docs.stable.xyz/en/explanation/technical-roadmap): Lists planned changes to the chain.
- [Stable Network Upgrades](https://docs.stable.xyz/en/reference/network-upgrades): Describes coordinated changes to transaction rules.
- [Stable Bank Module](https://docs.stable.xyz/en/explanation/bank-module): Explains how contracts can move native assets through the bank precompile.
- [Stable Accounts Overview](https://docs.stable.xyz/en/explanation/accounts-overview): Defines the standard Ethereum user account and gas asset.
- [Stable Node Installation](https://docs.stable.xyz/en/how-to/install-node#installation-method): Documents binary distribution and the lack of a supported source build.
- [Stable v1.10.0 Mainnet Release](https://stable-data-dist.s3.us-east-1.amazonaws.com/mainnet/binary/stabled-1.10.0-linux-amd64-mainnet.tar.gz): Bundles the changelog that disables Cosmos SDK transactions.
- [Mainnet Node Info](https://stable-rest.publicnode.com/cosmos/base/tendermint/v1beta1/node_info): Reports the running Stable version.

## Watch List
- [Stable Network Upgrades](https://docs.stable.xyz/en/reference/network-upgrades): Check release notes for new native signers or transaction types.
- [Stable Technical Roadmap](https://docs.stable.xyz/en/explanation/technical-roadmap): Check for a signing migration or new wallet rules.
- [Stable Wallets](https://docs.stable.xyz/en/reference/wallets): Check for alternate wallet verifiers and measured payment costs.
- [Mainnet EVM Parameters](https://stable-rest.publicnode.com/cosmos/evm/vm/v1/params): Compare the JSON list of active precompiles and contract permissions.

## Open Questions
- What does a full Safe passkey payment cost, including wallet setup and bundler execution?
