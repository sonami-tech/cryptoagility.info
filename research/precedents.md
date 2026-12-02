# Rating Precedents

Rulings on cases that the definitions in `src/data/status.ts` do not settle alone. Apply them the same way to every ecosystem. Add a ruling when a new kind of case is decided. When a ruling changes, re-rate every affected ecosystem.

## Scope

- Rate the path a normal user uses to secure funds on the chain's base layer. Consensus, validator, and bridge signatures are out of scope.
- The site rates blockchains, not tokens. When a token's project runs its own live chain, rate that chain (for example, OKB is rated as X Layer). Leave out tokens with no live chain of their own. `research/excluded.md` lists them.
- A stablecoin issuer's own chain gets a row, with the stablecoin's ticker when the chain uses it for fees. Arc, which uses USDC, is the example. The stablecoin itself stays excluded.

## Level

- Level rates capability: what the design allows. Progress is a separate rating.
- **Level 1 needs practical cost.** A contract or script path that can verify any scheme counts only if it runs at about the cost of a built-in verifier, fits normal transaction limits, and is the account's own spend rule. Ethereum fails this test: a Solidity verifier costs dozens of times a basic transfer. CKB passes: lock scripts run as compiled RISC-V. Composing hash-based one-time signatures from existing opcodes does not count as "any scheme."
- **A costly contract path does not raise the level.** Record it in `contractWorkaround` with cost evidence and rate the native path.
- **Level 2 versus Level 3 is plug-in versus project.** Ask: does a new scheme fit the chain's live rules for spending and paying fees, so that only the verifier and its encoding change? Encoding covers a type value, a key-selecting address version or prefix, size limits, a fee or gas charge, and key storage. If so, and a standing upgrade process can switch it on, the chain is Level 2. Anything more is a project and Level 3, for example a new transaction format, a new output or account model, a replaced spend rule, a new fee-payer model, or activation rules designed for that one upgrade.
- **Live means only the new scheme can spend.** A user can hold the native coin under the new scheme alone and send it with no old-scheme signature, including a fee payer, and no path remains that a broken old key could still spend. Rate the fastest such path open to any user.
- **An address version is encoding only if it selects the key type and changes nothing else.** If it changes how the spend condition is committed, it is a new output model. Bitcoin's BIP 360 output is a new output model. Tezos `tz5` is encoding.
- **Level 2 needs positive evidence.** Cite a past addition that was itself a plug-in, on an output or account whose rules reject the old scheme, or a public spec or code showing the next scheme fits as a plug-in. Name the reused rule in one sentence. Without evidence, the chain is not Level 2.
- **Not deciding factors:** how many schemes the chain has, who decides, on-chain or off-chain decisions, fork type, a fixed activation height, a specific scheme field, and whether users keep their account or move funds to a new one. A project calling the change a hard fork is a sign of Level 3, not proof.
- **A standing upgrade process reuses the same activation method across upgrades.** Recent use is supporting evidence. Timing can only move a chain from Level 2 down to Level 3, and only when a documented minimum delay is longer than three months.
- **A built-in verifier that only contracts can call does not make a chain Level 2.** Examples are P-256 precompiles such as RIP-7212 and EIP-7951. The native transaction signer decides the level. Base and Optimism set this pattern.
- **EIP-7702 delegation does not add a scheme.** The original ECDSA key keeps control of the account.
- **Level 3 is every chain that is not Level 1, Level 2, or None.** None means no public path: no plan, work, or discussion toward a new scheme on the rated path, and no past upgrade that added one that is still live. Discussion counts only when it comes from core developers or official channels.
- **A scheme added after launch is at least Level 3 evidence.** A documented upgrade after launch that added a scheme that can spend alone on the rated path shows a path while that path stays live. GateChain's EVM module is the example.
- **Level 2 can pair with No Public Plan.** A past plug-in addition or published code proves the capability. Progress tracks a current roadmap. Cronos POS is the example.
- **A scheme added after launch is a reason to test for Level 2, not proof of it.** This holds for classical and post-quantum schemes. Scheme count and post-quantum use do not set a level on their own.
- **A path set to retire keeps its level until it closes.** Note the retirement in the rating notes. Re-rate when the path closes or the upgrade process can no longer change it. A stated plan to ship new features elsewhere does not close the path. ZKsync Era is the example.
- **A chain that follows a stack's upgrades gets the stack's answer.** Upstream support counts only once the chain has enabled it or documented adopting it. Unichain follows the Superchain upgrades. World Chain has not committed to adopting the plan.

## Details

- `currentSchemes` lists the schemes that can spend alone on the rated path. Name contract-only verifiers separately. Say when code accepts a scheme but no mainnet spend is confirmed.

## Where It Stands

The table's Where It Stands column has two short Title Case labels. `scripts/check-data.mjs` limits each to 36 characters.

- **`statusNow` says what users have today on the rated path.** Use "One Classical Scheme", "Multiple Classical Schemes", "Classical and Post-Quantum Live", or "Post-Quantum Only". Count only schemes that `currentSchemes` lists as able to spend alone. Leave out contract-only verifiers and schemes with no confirmed mainnet spend. Use "Classical Schemes Only" when public sources do not show the count.
- **`statusNext` names the current work.** Start with "Post-Quantum" plus the furthest stage, such as "Proposed", "in Development", "Prototype", "on Devnet", "on Testnet", or "Planned". Use "No Plan" when no work is public. Use "Post-Quantum via Contracts" when a contract-only path is the only post-quantum option. Use a specific label when the standard set would mislead, such as "Will Follow Bitcoin" or "EraVM Set to Retire". Leave it empty when no further work is pending.
- **The labels add detail to Level and Progress and never contradict them.** Keep algorithm names in the expanded details.

## Progress

- Progress measures the chain's own roadmap toward adding new schemes. Post-quantum readiness alone does not count.
- A new scheme counts toward progress whether it is classical or post-quantum. For example, a P-256 passkey rollout counts the same as an ML-DSA rollout.
- Years of use of the original scheme alone do not make a chain Mature.
- A scheme added long ago, with no further roadmap, does not keep progress high. Cronos POS added P-256 in 2021 and has no further plan, so its progress is No Public Plan.
- A Level None chain has progress No Public Plan. A Level 3 chain cannot be Partially Live or higher.
- A verifier live for contracts only does not count as a live scheme on the rated path. Filecoin's P-256 verifier is an example.
