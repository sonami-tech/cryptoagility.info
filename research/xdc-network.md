# XDC Network

## Rated Path

The rated path is an ordinary account spending XDC. The mainnet client recovers the sender of signed user transactions with secp256k1 ECDSA. Validator signatures serve a separate purpose.

## Approach

An XDC developer proposal describes new wallet transaction types, a key registry, and a hard fork that keeps legacy signatures valid. XDC Innovation Labs identifies ML-DSA and Falcon as candidates for built-in verification. The v3.0.0-testnet-2 client includes a P-256 verifier in the Osaka set of built-in contracts. Network rules determine when clients can use that verifier.

## Why This Level

Level 3 fits because the native sender has one fixed scheme and the developer proposal gives a path to add schemes by hard fork. The strongest case for Level 2 is built-in signature verification combined with ERC-4337 wallets. An ERC-4337 wallet can run its own checks while the outer transaction follows the native sender rules. The ZKNOX Falcon benchmark measures about 3.8 million gas in EVM contract code.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [XDPoSChain v2.7.1 Transaction Signing](https://raw.githubusercontent.com/XinFinOrg/XDPoSChain/v2.7.1/core/types/transaction_signing.go), accessed 2026-11-30.

> Schedule a hard fork to enable PQ signatures while maintaining legacy signature support for compatibility.

Source: [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86), accessed 2026-11-30.

> Dedicated precompiled contracts for PQ signature verification.

Source: [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html), accessed 2026-11-30.

## Sources

- [XDC Developer Quick Guide](https://docs.xdc.network/xdcchain/developers/quick-guide/): The guide identifies the native asset and mainnet settings.
- [XDPoSChain v2.7.1 Transaction Signing](https://raw.githubusercontent.com/XinFinOrg/XDPoSChain/v2.7.1/core/types/transaction_signing.go): The mainnet client shows how nodes recover the sender.
- [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86): The proposal describes transaction types, key registration, and legacy compatibility.
- [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html): The research plan identifies candidate schemes and built-in verifiers.
- [XDPoSChain v3.0.0-testnet-2 Release](https://github.com/XinFinOrg/XDPoSChain/releases/tag/v3.0.0-testnet-2): The release identifies the build as testnet-only.
- [XDPoSChain v3.0.0-testnet-2 Built-In Contracts](https://raw.githubusercontent.com/XinFinOrg/XDPoSChain/v3.0.0-testnet-2/core/vm/contracts.go): The tagged code associates P-256 verification with the Osaka fork rules.
- [Etherspot on XDC](https://www.xdc.dev/alexandra_etherspot/account-abstraction-is-live-on-the-xdc-mainnet-with-etherspot-k8m): The announcement describes ERC-4337 contract wallets on XDC.
- [ZKNOX Falcon Benchmarks](https://raw.githubusercontent.com/ZKNoxHQ/ETHFALCON/main/doc/benchmarks.md): The benchmark reports gas costs for Falcon verification in EVM contracts.

## Watch List

- [XDPoSChain Releases](https://github.com/XinFinOrg/XDPoSChain/releases): Check for tagged builds that specify P-256 activation or support a new native transaction type.
- [XDC Improvement Proposals](https://github.com/XDC-Community/XIPs.github.io): Look for a proposal that defines sender validation and key registration for a new scheme.
- [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86): Look for links to a client patch or a testnet transaction signed with a new scheme.
- [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html): Check for scheme selection and deployment or activation evidence.

## Open Questions

- Which chain configuration activates the P-256 verifier, and at which block?
- Will a formal XDC proposal specify a new signature scheme for ordinary user payments?
