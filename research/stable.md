# Stable

## Rated Path
The rated path is a standard EVM payment from a user account. It uses secp256k1 ECDSA. EIP-7702 lets the account run contract code, but the original key still controls delegation.

## Approach
A new native signature scheme would require a network upgrade. A separate smart wallet can hold and transfer funds under contract-defined rules. Stable exposes a built-in P-256 verifier for contracts. The documented Safe passkey setup points to Daimo's Solidity verifier, which costs about 330,000 gas for the check alone.

## Why This Level
None fits the ordinary transaction path: one native scheme and no migration plan in the technical roadmap. A separate contract wallet gives the strongest case for Level 1. A working passkey owner shows support for one curve, not practical deployment and use of arbitrary signature schemes.

## Evidence
> EIP-7702 does not introduce a new signing scheme.

Source: [Stable EIP-7702 Guide](https://docs.stable.xyz/en/explanation/eip-7702), accessed 2026-11-30.

> Both are deployed on Stable, along with the Daimo P-256 verifier that the signer configuration points to for signature checks.

Source: [Stable Wallets: Safe](https://docs.stable.xyz/en/reference/wallets#safe), accessed 2026-11-30.

> This enables smart contracts to verify signatures from WebAuthn authenticators, secure hardware modules, and other systems using the P-256 curve.

Source: [Cosmos EVM P-256 Reference](https://docs.cosmos.network/evm/next/documentation/smart-contracts/precompiles/p256), accessed 2026-11-30.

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

## Watch List
- [Stable Network Upgrades](https://docs.stable.xyz/en/reference/network-upgrades): Check release notes for new native signers or transaction types.
- [Stable Technical Roadmap](https://docs.stable.xyz/en/explanation/technical-roadmap): Check for a signing migration or new wallet rules.
- [Stable Wallets](https://docs.stable.xyz/en/reference/wallets): Check for alternate wallet verifiers and measured payment costs.
- [Mainnet EVM Parameters](https://stable-rest.publicnode.com/cosmos/evm/vm/v1/params): Compare the JSON list of active precompiles and contract permissions.

## Open Questions
- What does a full payment from a contract wallet with a custom verifier cost, including deployment and execution?
- Can any non-EVM transaction path move ordinary user funds with a different key type?
