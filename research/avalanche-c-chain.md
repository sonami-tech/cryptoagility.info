# Avalanche C-Chain

## Rated Path

A native C-Chain transaction uses secp256k1 ECDSA to recover the account that sends AVAX and pays gas. The X-Chain, P-Chain, and contract wallets have separate rules.

## Approach

Ava Labs founder Emin Gün Sirer publicly discussed a hash-based fallback for Avalanche if ECDSA fails. The discussion is about protecting balances, but it gives no C-Chain design or roadmap. Granite's P-256 check serves contracts. ACP-209 proposes code delegation and keeps the original ECDSA key in control.

## Why This Level

Level 3 fits. The first rule to redesign is how a native transaction identifies and authorizes the sender that spends AVAX and pays gas. The client derives that sender from a secp256k1 signature. A fallback needs a native account authorization rule that accepts the new signer and excludes ECDSA for protected funds. The strongest case for None is that the discussion covers Avalanche as a whole and the separate Falcon and Dilithium precompile submission closed without merge. Sirer's public discussion of a backup for ECDSA balances is enough for Level 3.

## Evidence

> That's an approach that we will be exploring for Avalanche.

Source: [Emin Gün Sirer on ECDSA Fallbacks](https://x.com/el33th4xor/status/2108605573704905071), accessed 2026-11-30.

> we have an active group exploring hash-based alternatives to ECDSA.

Source: [Emin Gün Sirer on ECDSA Fallbacks](https://x.com/el33th4xor/status/2108605573704905071), accessed 2026-11-30.

> Sender returns the address derived from the signature (V, R, S) using secp256k1

Source: [Avalanche libevm Transaction Signing](https://raw.githubusercontent.com/ava-labs/libevm/v1.13.14-0.3.0.release/core/types/transaction_signing.go), accessed 2026-11-30.

> signer.balance -= transaction.gas_limit * effective_gas_price

Source: [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559), accessed 2026-11-30.


> They use the Ethereum cryptography of that release: Keccak-256 hashing, secp256k1 ECDSA transaction signatures and the Cancun precompiles at addresses 0x01 to 0x0a.

Source: [Cryptographic Primitives](https://docs.avax.network/docs/rpcs/other/standards/cryptographic-primitives#cryptography-in-ethereum-virtual-machine), accessed 2026-11-30.

> Adoption requires a coordinated network upgrade for the C-Chain.

Source: [ACP-204](https://docs.avax.network/docs/acps/204-precompile-secp256r1#backwards-compatibility), accessed 2026-11-30.

> To create a new ACP proposal, please follow the steps outlined in the top level README.md. This PR replaces that file, which it should not.

Source: [ACPs Pull Request 278](https://github.com/avalanche-foundation/ACPs/pull/278), accessed 2026-11-30.

> The introduction of EIP-7702 transactions will require a network upgrade to be scheduled.

Source: [ACP-209](https://github.com/avalanche-foundation/ACPs/blob/main/ACPs/209-eip7702-style-account-abstraction/README.md#backwards-compatibility), accessed 2026-11-30.

## Sources

- [Emin Gün Sirer on ECDSA Fallbacks](https://x.com/el33th4xor/status/2108605573704905071): Discusses a backup scheme for Avalanche and hash-based alternatives to ECDSA.
- [Avalanche libevm Transaction Signing](https://raw.githubusercontent.com/ava-labs/libevm/v1.13.14-0.3.0.release/core/types/transaction_signing.go): Shows how the client derives the native sender from a secp256k1 signature.
- [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559): Shows that the native signer pays for both the transfer and gas.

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
- [Avalanche Post-Quantum Signing Scope](https://x.com/el33th4xor/status/2128527396370280708): Places C-Chain work in contract verifiers and native signing work on the P-Chain and X-Chain.

## Watch List

- [ACPs Folder](https://github.com/avalanche-foundation/ACPs/tree/main/ACPs): Check for a new ACP on transaction signatures, post-quantum verifiers, or a backup scheme, and for a status change on ACP-209.
- [ACP Pull Requests About Quantum](https://github.com/avalanche-foundation/ACPs/pulls?q=is%3Apr+quantum): Check for new submissions that name Falcon, ML-DSA, SLH-DSA, or hash-based signatures.
- [ACP Discussions](https://github.com/avalanche-foundation/ACPs/discussions): Check for idea threads on post-quantum signatures before they become ACPs.
- [AvalancheGo Releases](https://github.com/ava-labs/avalanchego/releases): Check the release feed for upgrades that schedule signature ACPs or new verifier precompiles.
- [Avalanche Blog](https://www.avax.network/about/blog): Check for an official post-quantum roadmap or a backup cryptography plan.

## Open Questions

- The lattice cryptography pull request that Emin Gün Sirer mentioned has not been found in the public AvalancheGo or ACP repositories. If it exists, it may count as work toward a new scheme.
- Will the Avalanche-wide fallback research specify how C-Chain accounts spend and pay gas without ECDSA?
- Will ACP-209 get a reference implementation and an activation fork? The proposal needs a separate network upgrade and does not change the signature scheme.
- The Avalanche forum thread for the closed Falcon and Dilithium proposal did not load, so its later discussion could not be checked.
