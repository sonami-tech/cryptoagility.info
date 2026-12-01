# Flare

## Rated Path

The rated path is an ordinary account spending FLR and paying its transaction fee. Flare uses Ethereum-style transaction sender validation with secp256k1 ECDSA.

## Approach

Granite added the ACP-204 P-256 verifier for contracts. That verifier does not change how the protocol identifies the sender. Flare Research published a design for a new EVM transaction type that carries both ECDSA and Dilithium signatures.

## Why This Level

Level 3 fits. The first rule that needs a new design is the native transaction format. Flare Research specifies a new type that adds a Dilithium signature alongside ECDSA. The hybrid design does not show a send with the new scheme alone. The P-256 precompile does not change native spending or fee authorization.

The strongest case for None is the lack of a Flare rollout proposal. Flare lists the paper in its official research, so it counts as public work on the rated path even without a plan to deploy it.

## Evidence

> Matches Ethereum, 20-byte addresses using ECDSA.

Source: [Flare Network Overview](https://dev.flare.network/network/overview), accessed 2026-11-30.

> This ACP introduces a new precompiled contract and does not modify existing functionality.

Source: [ACP-204](https://raw.githubusercontent.com/avalanche-foundation/ACPs/main/ACPs/204-precompile-secp256r1/README.md), accessed 2026-11-30.

> propose a modification to the EVM transaction types.

Source: [Flare Research Hybrid Signature Paper](https://dev.flare.network/pdf/whitepapers/20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf), accessed 2026-11-30.

> Specifically, we introduce a new transaction type

Source: [Flare Research Hybrid Signature Paper](https://dev.flare.network/pdf/whitepapers/20220722-HybridPostQuantumDigitalSignatureSchemeForTheEthereumVirtualMachine.pdf), accessed 2026-11-30.

> A hybrid post-quantum digital signature scheme for the EVM

Source: [Flare Whitepapers](https://flare.network/whitepapers), accessed 2026-11-30.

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
- [Flare Whitepapers](https://flare.network/whitepapers): Lists the hybrid native-transaction design as official Flare research.

## Watch List

- [Flare Network Proposals](https://proposals.flare.network/): Look for a governance proposal to adopt hybrid transactions or change native signing.
- [Go-Flare Releases](https://github.com/flare-foundation/go-flare/releases): Check for sender validation changes, including changes inherited from upstream clients.
- [Flare Research Whitepapers](https://dev.flare.network/support/whitepapers): Look for a follow-up to the hybrid signature paper that specifies Flare integration.

## Open Questions

- Will Flare turn the hybrid EVM transaction design into a network upgrade proposal?
