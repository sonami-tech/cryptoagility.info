# Solana

## Rated Path
The rated path is a native SOL transfer. The protocol uses an Ed25519 public key as the signer address. The first signer also pays the fee. A program vault can hold SOL but cannot pay transaction fees.

## Approach
The Solana Foundation proposes adding a post-quantum signer for new wallets before migrating existing wallets. Anza proposes using a public-key hash as the address for new accounts and has prototyped a proof that binds a new key to an existing address.

## Why This Level
Level 3 fits. The first rule that needs a new design is how a signer address authorizes a spend. SIMD-0385 verifies each signature against the public key in the address list. Anza’s proposal uses a hash there instead, so native validation must bind the address to a separate key before that key can spend or pay fees. The strongest case for Level 2 is the larger v1 transaction, but it still specifies Ed25519 signatures. Program vaults cannot pay the fee without an Ed25519 signer.

## Evidence
> Accounts are currently indexed by a Ed25519 public key and the private key associated with that public key can be used to authorize transactions.

Source: [Anza: Securing Solana Against a Powerful Quantum Adversary](https://www.anza.xyz/blog/securing-solana-against-a-powerful-quantum-adversary), accessed 2026-11-30.

> Vaults are user defined programs and therefore cannot pay fees in the Solana protocol as it exists today.

Source: [Anza: Securing Solana Against a Powerful Quantum Adversary](https://www.anza.xyz/blog/securing-solana-against-a-powerful-quantum-adversary), accessed 2026-11-30.

> The basic idea is to let a user prove knowledge of the seed material underlying an existing Ed25519 account, then bind that account to a new post-quantum public key without changing the user’s address.

Source: [Anza: Securing Solana Against a Powerful Quantum Adversary](https://www.anza.xyz/blog/securing-solana-against-a-powerful-quantum-adversary), accessed 2026-11-30.

> If quantum becomes a credible threat, adopt a post-quantum scheme for new wallets

Source: [Solana Foundation: Solana’s Quantum Readiness (source file)](https://raw.githubusercontent.com/solana-foundation/solana-com/69ba2cf91c5db558641ba6e3702bf5a5d38f8e85/apps/media/content/posts/quantum-readiness.mdx), accessed 2026-11-30.

> we should index these new post-quantum accounts by public key hash rather than public key.

Source: [Anza: Securing Solana Against a Powerful Quantum Adversary](https://www.anza.xyz/blog/securing-solana-against-a-powerful-quantum-adversary), accessed 2026-11-30.

> consisting of a 64-byte Ed25519 signature.

Source: [SIMD-0385: Transaction V1 Format](https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/7a56bc9241056930caa2312bf0c8790a6799bccf/proposals/0385-transaction-v1.md#signatures), accessed 2026-11-30.

## Sources
- [Anza: Securing Solana Against a Powerful Quantum Adversary](https://www.anza.xyz/blog/securing-solana-against-a-powerful-quantum-adversary): Ed25519 account model, the native migration checklist, the seed proof, and why program vaults cannot replace a protocol change.
- [Solana Foundation: Solana’s Quantum Readiness (source file)](https://raw.githubusercontent.com/solana-foundation/solana-com/69ba2cf91c5db558641ba6e3702bf5a5d38f8e85/apps/media/content/posts/quantum-readiness.mdx): The three-phase wallet plan and the Falcon work by Anza and Firedancer. This is the repository source of `https://solana.com/news/quantum-readiness`.
- [SIMD-0385: Transaction V1 Format](https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/7a56bc9241056930caa2312bf0c8790a6799bccf/proposals/0385-transaction-v1.md): The 4,096-byte size limit and the rule that each signature is a 64-byte Ed25519 signature, with the first signer as fee payer.
- [Solana Foundation: Larger Transaction Sizes (source file)](https://raw.githubusercontent.com/solana-foundation/solana-com/69ba2cf91c5db558641ba6e3702bf5a5d38f8e85/apps/media/content/upgrades/larger-transaction-sizes.mdx): Mainnet activation of the v1 format. This is the repository source of `https://solana.com/upgrades/larger-transaction-sizes`.
- [SIMD-0075: Precompile for secp256r1](https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/7a56bc9241056930caa2312bf0c8790a6799bccf/proposals/0075-precompile-for-secp256r1-sigverify.md): The P-256 program instruction, which sits next to the existing Ed25519 and secp256k1 instructions.
- [Agave: block_cost_limits.rs](https://raw.githubusercontent.com/anza-xyz/agave/0690accd0cc17cda77bdac9b38b85e425d4428ec/cost-model/src/block_cost_limits.rs): Cost constants for native signatures and the Ed25519, secp256k1, and P-256 checks.
- [Agave: execution_budget.rs](https://raw.githubusercontent.com/anza-xyz/agave/0690accd0cc17cda77bdac9b38b85e425d4428ec/program-runtime/src/execution_budget.rs): The 1,400,000 compute unit transaction limit.
- [Anza cryptography PR #10](https://github.com/anza-xyz/cryptography/pull/10): The merged experimental proof of knowledge of an Ed25519 seed and its limits.
- [Firedancer PR #9446](https://github.com/firedancer-io/firedancer/pull/9446): Native Falcon-512 benchmarks and the closure of the syscall work because a program-level Falcon verifier is viable.
- [SIMD-0461 PR](https://github.com/solana-foundation/solana-improvement-documents/pull/461): The proposed Falcon verification syscall for programs, which its author closed until there is more demand.
- [Anza solana-sdk PR #537](https://github.com/anza-xyz/solana-sdk/pull/537): The draft liboqs Falcon implementation for SIMD-0461.
- [Draft SIMD-0714](https://raw.githubusercontent.com/soundsonacid/solana-improvement-documents/708-simd/proposals/0714-simd.md): Proposed vector instructions, with prototype Falcon-512 costs for scalar and vector execution.
- [Project Eleven: Post-Quantum Security for the Solana Network](https://www.projecteleven.com/blog/project-eleven-to-advance-post-quantum-security-for-the-solana-network): The post-quantum signature prototype on a Solana test network.
- [Blueshift: Quantum-Proofing Solana](https://blueshift.gg/research/quantum-proofing-solana): Winternitz vaults, Winterwallet, and the proposed Falcon-512 address migration.
- [Blueshift: solana-falcon512](https://github.com/blueshift-gg/solana-falcon512/blob/0ee114f669c08bbaa37a607eb596db0214bd762f/README.md): The unaudited program-level Falcon-512 verifier and its 174,931 compute unit benchmark.
- [Blueshift: Vector](https://github.com/blueshift-gg/vector/blob/f806f6cae32030098dc06d97bcd0f0aabed29a7e/Readme.md): A program that lets Falcon-512 and other keys control an account, with an Ed25519 fee payer still required. The README says the program is undeployed.
- [Solana Compass: Squads Falcon-512 test claim](https://solanacompass.com/news/squads-builder-says-falcon-512-post-quantum-multisig-voting-has-been-tested-on-solana-mainnet): A reported mainnet test of Falcon-512 multisig voting with no public transaction reference.
- [Agave Cross-Program Invocation Rules](https://raw.githubusercontent.com/anza-xyz/agave/v4.4.2/program-runtime/src/cpi.rs): Rejects calls to built-in signature verification from inside another instruction.
- [Original Vector Instructions Draft](https://raw.githubusercontent.com/soundsonacid/solana-improvement-documents/ed4626aba492251938c14ccddd5ded1124f50984/proposals/0708-vector-intrinsics.md): Records the Falcon-512 benchmark before the draft was renumbered to SIMD-0714.

## Watch List
- [SIMD pull requests](https://github.com/solana-foundation/solana-improvement-documents/pulls): Look for a new SIMD that adds a post-quantum signer type or address versioning, and for SIMD-0461 to reopen. Check open and merged PRs on each update.
- [Draft SIMD-0714 PR](https://github.com/solana-foundation/solana-improvement-documents/pull/714): Look for a status change from Draft and for revised Falcon-512 compute costs.
- [Solana upgrades source folder](https://github.com/solana-foundation/solana-com/tree/main/apps/media/content/upgrades): Look for a new upgrade page about post-quantum signatures or wallet migration. Check the folder commit history, because the solana.com pages can block automated fetches.
- [Agave releases feed](https://github.com/anza-xyz/agave/releases.atom): Look for feature gates that add a new transaction signer type or Falcon verification.
- [Anza solana-sdk PR #537](https://github.com/anza-xyz/solana-sdk/pull/537): Look for the draft Falcon implementation to merge or close.
- [Anza cryptography commits](https://github.com/anza-xyz/cryptography/commits/master): Look for the seed proof to leave the experimental folder or gain an in-circuit Ed25519 check.
- [Anza blog](https://www.anza.xyz/blog): Look for posts that update the post-quantum migration plan or name a final scheme.

## Open Questions
- The solana.com pages for the quantum readiness plan and the larger transaction sizes returned a browser check, so they could not be fetched. The evidence uses the source files in the solana-foundation/solana-com repository. Confirm the live pages match at the next update.
- The program-level Falcon syscall work has stopped: SIMD-0461 is closed, and the Firedancer syscall PR closed without a merge. No SIMD for a native post-quantum signer type or address versioning was found. A seed-proof prototype exists, but the draft SDK pull request targets the program syscall, not a new transaction signer. Check for active work on a native signer and a migration specification.
- The reported Squads mainnet test of Falcon-512 voting has no public transaction, address, or code. The current Vector README says the program is undeployed, so the test claim is unverified.
- The Falcon-512 program verifier and Vector state no audit. The Falcon program cost is about 175,000 compute units, and Vector reports about 170,000 for a Falcon advance.
- Settle whether a fee-sponsor or rotating fee-payer design could ever let a program vault secure funds without a vulnerable Ed25519 key. Today the fee payer must sign with Ed25519.
