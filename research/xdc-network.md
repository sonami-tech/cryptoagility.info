# XDC Network

## Rated Path

The rated path is an ordinary account spending XDC. The mainnet client recovers the sender from a secp256k1 ECDSA signature. Validator and contract signature checks do not change that rule.

## Approach

An XDC developer proposal calls for new transaction types that use a key registry and coexist with legacy transactions. The XDC Innovation Labs roadmap also lists hybrid signatures, contract verifiers, and account abstraction. A verifier that a contract calls does not let an ordinary account originate a native transaction with a different scheme.

## Why This Level

Level 3 applies. The first rule that needs a new design is native sender authorization: the client recovers the sender from ECDSA, while the developer proposal uses a new transaction type tied to a registered key. The strongest case for Level 2 is the proposed built-in verifiers, but these are contract calls, not alternatives to the native sender check.

## Evidence

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [XDPoSChain v2.7.1 Transaction Signing](https://raw.githubusercontent.com/XinFinOrg/XDPoSChain/v2.7.1/core/types/transaction_signing.go), accessed 2026-11-30.

> Schedule a hard fork to enable PQ signatures while maintaining legacy signature support for compatibility.

Source: [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86), accessed 2026-11-30.

> Dedicated precompiled contracts for PQ signature verification.

Source: [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html), accessed 2026-11-30.

> Introduce PQ signatures at the transaction layer through new transaction types, leveraging the existing registration contract.

Source: [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86), accessed 2026-11-30.

> Proposed account-abstraction support would require reviewed XDC specifications, implementation and activation rules.

Source: [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html), accessed 2026-11-30.

## Sources

- [XDC Developer Quick Guide](https://docs.xdc.network/xdcchain/developers/quick-guide/): The guide identifies the native asset and mainnet settings.
- [XDPoSChain v2.7.1 Transaction Signing](https://raw.githubusercontent.com/XinFinOrg/XDPoSChain/v2.7.1/core/types/transaction_signing.go): The mainnet client shows how nodes recover the sender.
- [XDC Developer Migration Proposal](https://www.xdc.dev/gary/securing-xdc-with-post-quantum-signatures-2j86): The proposal describes transaction types, key registration, and legacy compatibility.
- [XDC Innovation Labs Quantum Roadmap](https://xdc.network/quantum-roadmap.html): The research plan identifies candidate schemes, built-in verifiers, and account abstraction as intended work.
- [XDPoSChain v2.9.2-testnet Release](https://github.com/XinFinOrg/XDPoSChain/releases/tag/v2.9.2-testnet): Lists P-256 code and states that Prague activation was unscheduled in that release.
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
