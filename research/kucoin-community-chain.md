# KuCoin Community Chain

## Rated Path

The rated path is an ordinary KCC account spending KCS and paying its own fees. The client recovers the sender from a secp256k1 ECDSA signature.

## Approach

A new native scheme would require KCC to change its sender authorization rule. A Solidity wallet can use a custom verifier for contract funds, but it does not change how the chain verifies the sender of a fee-paying transaction.

## Why This Level

None applies. The reviewed KCC proposals, client releases, and roadmap show no work or core discussion of a different native signer. The best case for Level 3 is KuCoin’s post-quantum gateway test and mention of possible wallet work. The test covered exchange HTTPS connections, and the announcement did not propose changing KCC’s spend rule.

## Evidence

> // Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [KCC Transaction Signer](https://raw.githubusercontent.com/kcc-community/kcc/v1.4.8-stable/core/types/transaction_signing.go), accessed 2026-11-30.

> KCC Improvement Proposals (KIPs) describe standards for the KCC platform, including Chain, Dex, and Dapps.

Source: [KCC Improvement Proposals](https://github.com/kcc-community/KIPs), accessed 2026-11-30.

> during the establishment of an HTTPS connection between the user's browser and the KuCoin server

Source: [KuCoin Post-Quantum Gateway Test](https://www.kucoin.com/blog/en-kucoin-releases-post-quantum-cryptography-pqc-gateway-proof-of-concept), accessed 2026-11-30.

## Sources

- [KuCoin Community Chain Mainnet Announcement](https://www.prnewswire.com/news-releases/mainnet-of-kucoin-community-chain-kcc-launched-to-promote-kcc-ecological-plan-301313638.html): KuCoin identifies KCS as the chain's native fee token.
- [KuCoin KCC Ecosystem Overview](https://www.kucoin.com/blog/th-the-kcc-ecosystem-a-new-era-of-growth-and-future-horizons): KuCoin describes KCC's use of KCS and its development priorities.
- [KCC Transaction Signer](https://raw.githubusercontent.com/kcc-community/kcc/v1.4.8-stable/core/types/transaction_signing.go): The client defines how to recover a transaction sender from a secp256k1 signature.
- [KCC Improvement Proposals](https://github.com/kcc-community/KIPs): The repository lists proposals for changing chain standards.
- [KCC Milestones](https://docs.kcc.io/future-developments/milestone): The guide records planned development areas for the chain.
- [Deploy a Smart Contract With Remix](https://docs.kcc.io/developers/deploy-smart-contract/using-remix): The developer guide shows how to deploy Solidity contracts on KCC.
- [KuCoin Post-Quantum Gateway Test](https://www.kucoin.com/blog/en-kucoin-releases-post-quantum-cryptography-pqc-gateway-proof-of-concept): KuCoin identifies HTTPS as the target of its experiment and discusses possible follow-on work.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo benchmarks a Solidity signature check.

## Watch List

- [KCC Improvement Proposals](https://github.com/kcc-community/KIPs): Check new proposals and pull requests for key types, transaction formats, or a migration fork.
- [KCC Client Releases](https://github.com/kcc-community/kcc/releases): Read release notes and tagged signer code for changes to transaction validation.
- [KCC Milestones](https://docs.kcc.io/future-developments/milestone): Check roadmap changes for a native signing migration.
- [KuCoin Blog](https://www.kucoin.com/blog): Search post-quantum announcements for a KCC proposal or wallet specification.

## Open Questions

- Will KuCoin's wallet research lead to a KCC proposal for native transaction signing?
