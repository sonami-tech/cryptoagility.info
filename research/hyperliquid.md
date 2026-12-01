# Hyperliquid

## Rated Path

The rated paths are direct HYPE transfers on HyperCore and native HYPE transfers on HyperEVM. Both use secp256k1 ECDSA. On HyperEVM the native sender also authorizes payment of gas in HYPE.

## Approach

HyperCore recovers a signer from the signature and payload. Its two signing formats change the payload, and both verify the same signature algorithm. HyperEVM uses EIP-1559. The published Hyperliquid protocol proposals give no design for adding another native signer.

## Why This Level

None fits because there is no public native signing migration for either path. The strongest case for Level 1 is qVAULT's live Falcon verifier for deposited HyperEVM HYPE. The audit measured about 1.37 million gas for verification alone. The vault has separate withdrawal and delayed recovery rules. It does not show an arbitrary native spend and fee path at practical cost.

## Evidence

> An incorrect signature results in recovering a different signer based on the signature and payload

Source: [Hyperliquid Signing Guide](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/signing.md), accessed 2026-11-30.

> In particular, EIP-1559 is enabled on the HyperEVM.

Source: [Hyperliquid: HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm.md), accessed 2026-11-30.


> HYPE is the native gas token on the HyperEVM.

Source: [Hyperliquid: HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm), accessed 2026-11-30.

> `address = Account.recover_message(structured_data, vrs=[signature["v"], signature["r"], signature["s"]])`

Source: [Hyperliquid Python SDK: Signing](https://raw.githubusercontent.com/hyperliquid-dex/hyperliquid-python-sdk/master/hyperliquid/utils/signing.py), accessed 2026-11-30.

> As recommended by the auditor, qVAULT.xyz verifies Falcon signatures directly in the contract, instead of compressing the Falcon proofs and implementing only a Groth16 verifier in the contract.

Source: [QLABS: qVAULT on Hyperliquid](https://qlabs.tech/blog/qvaultxyz-advances-quantum-safe-protection-for-hyperliquid), accessed 2026-11-30.

## Sources

- [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559): Defines the type-2 secp256k1 signature and charges the signer for gas.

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
