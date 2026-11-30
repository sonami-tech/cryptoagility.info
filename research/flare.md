# Flare

## Rated Path

The rated path is an ordinary account spending FLR. Flare follows Ethereum's account model and authenticates the sender of ordinary transactions with secp256k1 ECDSA.

## Approach

Granite includes a built-in P-256 signature verifier for contracts. ACP-204 specifies a charge of 6,900 gas. Flare Research describes a separate design that would change the EVM transaction format to combine a classical signature and a Dilithium signature.

## Why This Level

None fits because the native path has one fixed scheme and the reviewed network proposals show no migration plan. The strongest case for Level 3 is the hybrid transaction design. It is research without a Flare rollout commitment. P-256 also gives smart wallets a built-in check, while native sender validation still uses secp256k1.

## Evidence

> Matches Ethereum, 20-byte addresses using ECDSA.

Source: [Flare Network Overview](https://dev.flare.network/network/overview), accessed 2026-11-30.

> This ACP introduces a new precompiled contract and does not modify existing functionality.

Source: [ACP-204](https://raw.githubusercontent.com/avalanche-foundation/ACPs/main/ACPs/204-precompile-secp256r1/README.md), accessed 2026-11-30.

> propose a modification to the EVM transaction types.

Source: [Flare Research Hybrid Signature Paper](https://dev.flare.network/pdf/whitepapers/20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf), accessed 2026-11-30.

## Sources

- [Flare Network Overview](https://dev.flare.network/network/overview): The guide describes Flare's Ethereum-compatible transaction and address formats.
- [Go-Flare v1.14.0 Release](https://github.com/flare-foundation/go-flare/releases/tag/v1.14.0): The release identifies the Granite upgrade.
- [Go-Flare v1.14.0 Flare Release Notes](https://raw.githubusercontent.com/flare-foundation/go-flare/v1.14.0/RELEASES-flare.md): The notes specify Granite's activation schedule on Flare.
- [Go-Flare v1.14.0 Bundled Avalanche Changelog](https://raw.githubusercontent.com/flare-foundation/go-flare/v1.14.0/avalanchego/RELEASES.md): The changelog lists ACP-204 under Granite.
- [ACP-204](https://raw.githubusercontent.com/avalanche-foundation/ACPs/main/ACPs/204-precompile-secp256r1/README.md): The specification defines the P-256 contract call and its gas charge.
- [Flare Research Hybrid Signature Paper](https://dev.flare.network/pdf/whitepapers/20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf): The paper describes an EVM transaction with classical and post-quantum signatures.
- [Flare Network Proposals](https://proposals.flare.network/): The governance index lists network proposals and their scope.
- [Safe Passkey Guide](https://docs.safe.global/advanced/passkeys/passkeys-safe): Safe explains how a smart wallet can use a built-in P-256 verifier.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo reports a gas benchmark for P-256 verification in Solidity.

## Watch List

- [Flare Network Proposals](https://proposals.flare.network/): Look for a governance proposal to adopt hybrid transactions or change native signing.
- [Go-Flare Releases](https://github.com/flare-foundation/go-flare/releases): Check for sender validation changes, including changes inherited from upstream clients.
- [Flare Research Whitepapers](https://dev.flare.network/support/whitepapers): Look for a follow-up to the hybrid signature paper that specifies Flare integration.

## Open Questions

- Will Flare turn the hybrid EVM transaction design into a network upgrade proposal?
