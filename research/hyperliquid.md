# Hyperliquid

## Rated Path

The rated paths are direct HYPE transfers on HyperCore and from ordinary HyperEVM accounts. Both use secp256k1 ECDSA. HYPE in a third-party vault follows the vault's separate withdrawal rules.

## Approach

A protocol upgrade would need to add a new native signature check. HyperCore uses different typed-data formats for different actions, but they use the same signature algorithm. On HyperEVM, qVAULT can check Falcon for normal withdrawals of deposited HYPE. The audited design also has delayed recovery. The audit's verifier test used about 1.37 million gas for the check alone.

## Why This Level

The design meets the None rule: the rated paths use one fixed algorithm, and the published protocol proposals do not specify a migration. An official native migration plan would support Level 3. The strongest case for Level 1 is the vault path, because a contract can verify a different scheme without a fork. The example applies only to deposited funds, and its gas and recovery rules do not establish a practical general signing path.

## Evidence

> HYPE is the native gas token on the HyperEVM.

Source: [Hyperliquid: HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm), accessed 2026-11-30.

> `address = Account.recover_message(structured_data, vrs=[signature["v"], signature["r"], signature["s"]])`

Source: [Hyperliquid Python SDK: Signing](https://raw.githubusercontent.com/hyperliquid-dex/hyperliquid-python-sdk/master/hyperliquid/utils/signing.py), accessed 2026-11-30.

> As recommended by the auditor, qVAULT.xyz verifies Falcon signatures directly in the contract, instead of compressing the Falcon proofs and implementing only a Groth16 verifier in the contract.

Source: [QLABS: qVAULT on Hyperliquid](https://qlabs.tech/blog/qvaultxyz-advances-quantum-safe-protection-for-hyperliquid), accessed 2026-11-30.

## Sources

- [HyperEVM Launch Announcement](https://app.hyperliquid.xyz/announcement/wctu4xz6fze): Links to the foundation's mainnet launch notice; the developer guide provides the readable technical details.
- [HyperEVM Developer Guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm): Explains how HyperEVM fits into Hyperliquid and identifies HYPE as its native token.
- [HyperCore Signing Guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/signing): Distinguishes the two action formats and explains signer recovery.
- [Hyperliquid Python SDK](https://raw.githubusercontent.com/hyperliquid-dex/hyperliquid-python-sdk/master/hyperliquid/utils/signing.py): Shows Ethereum-style signing and signer recovery for HyperCore actions.
- [Hyperliquid Improvement Proposals](https://hyperliquid.gitbook.io/hyperliquid-docs/hyperliquid-improvement-proposals-hips.md): Lists published protocol proposals.
- [QLABS qVAULT Deployment](https://qlabs.tech/blog/qvaultxyz-advances-quantum-safe-protection-for-hyperliquid): Describes the HyperEVM deployment and direct Falcon verification for deposits.
- [Fairyproof qVAULT Audit](https://www.fairyproof.com/doc/PQC_Vault_audit_report.pdf): Records delayed recovery tests and the verifier gas benchmark for the audited version.

## Watch List

- [Hyperliquid Improvement Proposals](https://hyperliquid.gitbook.io/hyperliquid-docs/hyperliquid-improvement-proposals-hips.md): Compare the proposal index for account signing or migration plans.
- [HyperCore Signing Guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/signing.md): Compare the documented signing formats and key types between updates.
- [HyperEVM Developer Guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm.md): Check for new transaction types and account validation rules.
- [Hyperliquid Python SDK Releases](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/releases.atom): Check the release feed for changes to wallet signing and signer recovery.
- [QLABS Blog](https://qlabs.tech/blog): Check for updated vault deployments, audits, and recovery policies.

## Open Questions

- Does the deployed vault bytecode match the audited version, including its recovery paths?
- What does a complete Falcon withdrawal cost on HyperEVM, including calldata and vault execution?
