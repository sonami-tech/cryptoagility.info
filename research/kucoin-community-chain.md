# KuCoin Community Chain

## Rated Path

The KCC client uses secp256k1 ECDSA to recover the sender of an ordinary transaction. This is the chain's native rule for authorizing transfers from key-controlled accounts.

## Approach

A new native scheme requires an upgrade to the KCC transaction rules. Developers can deploy Solidity wallets that use a custom verifier to control their own funds. The gas cost of a single signature check covers only part of the cost of a complete transfer.

## Why This Level

The None rule fits one fixed native scheme and no official migration plan. The strongest case for Level 3 is KuCoin's post-quantum security research and its mention of future wallet work. The published test covers HTTPS connections to the exchange. The KCC proposals and roadmap do not describe a migration for native signing.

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
