# Avalanche C-Chain

## Rated Path

Ordinary C-Chain accounts hold funds, and validators accept a transaction from such an account only with a secp256k1 ECDSA signature. This is the default path for user funds, so it is the rated path. ERC-4337 smart accounts can run other verification code, but they are a contract workaround and are not rated. The X-Chain and P-Chain use separate address and signature rules and are not part of this rating.

## Approach

The C-Chain runs the EVM with the Ethereum transaction rules, so it has one native signature scheme. A new scheme would need an Avalanche Community Proposal (ACP) and a coordinated network upgrade. No active ACP proposes a new transaction signature scheme. A submission for Falcon and Dilithium verifiers was closed without merge because it did not follow the ACP process. Granite added a P-256 verifier for contracts, and Helicon did not change transaction signing. ACP-209 would add EIP-7702-style code delegation, but its status is Proposed, and the original ECDSA key would still sign the delegation.

## Why This Level

The design meets None: the protocol has one fixed scheme and no official migration plan. The strongest case for Level 3 is that Ava Labs leaders have spoken in public about lattice and hash-based research and a possible backup scheme, but no ACP, roadmap, or client code records it. Contract wallets can verify any scheme in Solidity, but an ML-DSA-44 check costs about 1.2 million gas, about 58 times a basic 21,000-gas transfer, which is not practical cost, so this is not Level 1.

## Evidence

> They use the Ethereum cryptography of that release: Keccak-256 hashing, secp256k1 ECDSA transaction signatures and the Cancun precompiles at addresses 0x01 to 0x0a.

Source: [Cryptographic Primitives](https://docs.avax.network/docs/rpcs/other/standards/cryptographic-primitives#cryptography-in-ethereum-virtual-machine), accessed 2026-11-30.

> Adoption requires a coordinated network upgrade for the C-Chain.

Source: [ACP-204](https://docs.avax.network/docs/acps/204-precompile-secp256r1#backwards-compatibility), accessed 2026-11-30.

> To create a new ACP proposal, please follow the steps outlined in the top level README.md. This PR replaces that file, which it should not.

Source: [ACPs Pull Request 278](https://github.com/avalanche-foundation/ACPs/pull/278), accessed 2026-11-30.

> The introduction of EIP-7702 transactions will require a network upgrade to be scheduled.

Source: [ACP-209](https://github.com/avalanche-foundation/ACPs/blob/main/ACPs/209-eip7702-style-account-abstraction/README.md#backwards-compatibility), accessed 2026-11-30.

## Sources

- [Cryptographic Primitives](https://docs.avax.network/docs/rpcs/other/standards/cryptographic-primitives): Documents secp256k1 ECDSA transaction signatures on the C-Chain and the P-256 verifier since Granite.
- [ACP-204](https://docs.avax.network/docs/acps/204-precompile-secp256r1): Specifies the P-256 contract verifier at 6,900 gas and the need for a network upgrade.
- [AvalancheGo v1.14.0](https://github.com/ava-labs/avalanchego/releases/tag/v1.14.0): Schedules Granite, including ACP-204, for mainnet.
- [ACP-209](https://github.com/avalanche-foundation/ACPs/blob/main/ACPs/209-eip7702-style-account-abstraction/README.md): Specifies EIP-7702-style code delegation and lists its status as Proposed.
- [ACPs Pull Request 209](https://github.com/avalanche-foundation/ACPs/pull/209): Records the submission of ACP-209.
- [ACPs Pull Request 278](https://github.com/avalanche-foundation/ACPs/pull/278): Records the Falcon and Dilithium verifier proposal and its closure without merge.
- [Helicon Upgrade](https://docs.avax.network/docs/primary-network/helicon-upgrade): Lists the six ACPs in Helicon, none of which changes transaction signatures.
- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702): Specifies that the original secp256k1 key signs the delegation, so ECDSA keeps control.
- [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337): Specifies smart-account validation, which lets an account use a different signature scheme.
- [Candide Supported Networks](https://docs.candide.dev/wallet/api/supported-networks/): Lists Avalanche C-Chain as a supported smart-account network.
- [Fireblocks ML-DSA Verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier): Measures 1,226,311 gas for one ML-DSA-44 check in Solidity, not counting the base transaction cost or calldata.
- [Emin Gün Sirer on Quantum Readiness](https://x.com/el33th4xor/status/1866235573503230357): States that a lattice cryptography pull request exists but is not used. The post does not link the pull request.
- [Crypto Briefing on Backup Cryptography](https://cryptobriefing.com/ava-labs-backup-cryptography-ai-security/): Reports internal hash-based research at Ava Labs with no timeline. This is a secondary source.

## Watch List

- [ACPs Folder](https://github.com/avalanche-foundation/ACPs/tree/main/ACPs): Check for a new ACP on transaction signatures, post-quantum verifiers, or a backup scheme, and for a status change on ACP-209.
- [ACP Pull Requests About Quantum](https://github.com/avalanche-foundation/ACPs/pulls?q=is%3Apr+quantum): Check for new submissions that name Falcon, ML-DSA, SLH-DSA, or hash-based signatures.
- [ACP Discussions](https://github.com/avalanche-foundation/ACPs/discussions): Check for idea threads on post-quantum signatures before they become ACPs.
- [AvalancheGo Releases](https://github.com/ava-labs/avalanchego/releases): Check the release feed for upgrades that schedule signature ACPs or new verifier precompiles.
- [Avalanche Blog](https://www.avax.network/about/blog): Check for an official post-quantum roadmap or a backup cryptography plan.

## Open Questions

- The lattice cryptography pull request that Emin Gün Sirer mentioned has not been found in the public AvalancheGo or ACP repositories. If it exists, it may count as work toward a new scheme.
- Ava Labs has reported internal hash-based research only through press coverage. A primary source would be needed before this counts as a plan.
- Will ACP-209 get a reference implementation and an activation fork? The proposal needs a separate network upgrade and does not change the signature scheme.
- The Avalanche forum thread for the closed Falcon and Dilithium proposal did not load, so its later discussion could not be checked.
