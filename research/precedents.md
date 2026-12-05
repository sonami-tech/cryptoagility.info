# Rating Precedents

Rulings on cases that the definitions in `src/data/status.ts` do not settle alone. Apply them the same way to every ecosystem. The rulings will change as blockchains, cryptography, and threats change. Add a ruling when a new kind of case is decided. When a ruling changes, re-rate every affected ecosystem.

## Scope

- **Rate the path a normal user uses to secure funds on the chain's base layer.** Consensus, validator, and bridge signatures are out of scope.
- **Rate blockchains, not tokens.** When a token's project runs its own live chain, rate that chain. For example, OKB is rated as X Layer. Leave out tokens with no live chain of their own. `research/excluded.md` lists them.
- **A stablecoin issuer's own chain gets a row.** The row uses the stablecoin's ticker when the chain uses the stablecoin for fees. Arc, which uses USDC, is the example. The stablecoin itself stays excluded.

## Level

- **Level rates capability: what the design allows.** Progress is a separate rating.
- **A new scheme is live when only it can spend.** A user can hold the native coin under the new scheme alone and send it with no old-scheme signature, not even from a fee payer. No path remains that a broken old key could still spend. Rate the quickest path to this state that passes the level tests and is open to any user.
- **A key that can change a spend rule counts by who holds it.** If the account owner's old-scheme key can change or bypass the rule, it is an old-scheme spending path. If a maintainer key can upgrade shared script or contract code, treat it like the chain's own upgrade process, which is out of scope. Note it in the rating notes when deployed use depends on such a key.

### Level 1

- **Trace the protocol's spend rule.** Identify who can spend or replace the account or cell's spend rule, which transaction authorizations the protocol requires, and how those funds pay the fee. A script or contract qualifies when the protocol uses it as that spend rule. An experimental wallet can demonstrate capability regardless of adoption. A forwarder or sequencer can carry an already authorized transaction. A required old-scheme signature on a separate transaction fails this test even if the same user signs both. A configuration open to any user can qualify even when other configurations use guardians. An independent party with direct authority over an individual spend rule fails this test. Block authentication and transport alone are outside this test. Apply the independent shared-code maintenance precedent above and disclose deployed dependence on the key.
- **Show a general path for user-defined verifiers.** One full-strength custom verifier demonstrates feasibility for that scheme. A built-in verifier alone establishes support for its own scheme. Assess practical support using realistic full-strength schemes with different resource demands. A path fails Level 1 when credible evidence shows a protocol barrier rules out practical use of a representative scheme. One over-limit implementation or an unrealistic outlier cannot establish that barrier.
- **Measure the full transfer under ordinary and heavy demand.** Compare equivalent native transfers with custom and standard signatures on the same chain. Where admission is in doubt, check a submission route open to any user and its binding limits. Identify the resources under pressure. Leave any relevant unmeasured load case open. Match inclusion delays where possible. Record observed delay, rejection, or non-inclusion at the fees tested. Report the total fee in native units and the fee ratio where available. Report binding capacity separately and distinguish hard limits from congestion targets. Label estimates and the fee components they cover. Label testnet and benchmark figures. A fixed token price normalizes comparisons; report it separately from what users paid at the time.
- **Judge practicality for ordinary users.** Use absolute fees, the fee ratio, and timely inclusion under heavy demand. Include material unavoidable setup in the judgment and report setup fees, required locked capital, and any material unavoidable wait before the first independent spend separately from repeat transfer costs. Explain borderline decisions and apply the same reasoning to comparable cases. Record a contract alternative that fails the test in `contractWorkaround` with the evidence.
- **Leave research gaps open.** A gap alone cannot lower an existing rating. Lower levels require their own evidence. When this rule changes, review every ecosystem before changing ratings. If evidence rules out a current rating and supports no replacement, make a separate publication decision. Live, Progress, and retirement retain their separate rules.

### Level 2

- **Level 2 versus Level 3 is plug-in versus project.** Ask: does a new scheme fit the chain's current rules for spending and paying fees, so that only the verifier and its encoding change? If so, and a standing upgrade process can switch it on, the chain is Level 2.
  - Encoding covers a type value, a key-selecting address version or prefix, size limits, a fee or gas charge, and key storage.
  - Anything more is a project and not Level 2. Examples are a new transaction format, a new output or account model, a replaced spend rule, a new fee-payer model, and activation rules designed for that one upgrade. A fixed activation height set by the chain's usual process is fine. A new activation method made for one upgrade is a project. A project is Level 3, or None when no public path exists.
- **An address version is encoding only if it selects the key type and changes nothing else.** If it changes how the spend condition is committed, it is a new output model. Bitcoin's BIP 360 output is a new output model. Tezos `tz5` is encoding.
- **Level 2 needs positive evidence.** Cite either a past addition that was itself a plug-in, or a public spec or code that shows the next scheme fits as a plug-in. Either way, the evidence must show that a user can hold funds under the new scheme alone, for example by disabling the old key or by moving funds to an account that only the new scheme controls. The new scheme authorizes the spend and the fee, and the old scheme cannot spend those funds. Name the reused rule in one sentence. Without this evidence, the chain is not Level 2. Code from the last published release that the chain ran on mainnet keeps counting after the chain stops publishing source, until public evidence shows the path changed. Name the release and the closed source in the rating notes.
- **Level 2 can pair with No Public Plan.** Published code can prove the capability before any scheme is added. A past plug-in addition proves it too, and also counts toward Progress as a finished addition. Arweave’s addition of ECDSA to format 2 transfers is an example.
- **A standing upgrade process reuses the same activation method across upgrades.** Recent use is supporting evidence. Timing can only move a chain from Level 2 down to Level 3, and only when its rules require more than three months (92 days) from the first formal step, such as a vote or proposal, to activation. Count the minimum the rules require, not typical delays.
- **These factors do not decide the level.** They are how many schemes the chain has, who decides, whether decisions are on-chain or off-chain, fork type, a fixed activation height, a specific scheme field, and whether users keep their account or move funds to a new one. A project calling the change a hard fork is a sign of Level 3, not proof.
- **A built-in verifier that only contracts can call does not make a chain Level 2.** Examples are P-256 precompiles such as RIP-7212 and EIP-7951. The native transaction signer decides the level. Base and Optimism set this pattern.
- **EIP-7702 delegation does not add a scheme.** The original ECDSA key keeps control of the account.

### Level 2 Method Maturity Pilot

- **Rate the method once.** Name the rated path and track parallel methods separately. Use the first distinct classical or post-quantum scheme to pass the pilot. It must first become usable on that path after the chain's mainnet launch. Launch schemes and schemes previously usable on that path form the baseline.
- **Verify the addition.** Cite versioned rules and mainnet activation. For a bundled release, show a reproducible split from the same pre-upgrade state. The replacement alone must preserve ordinary spending and fees, expose reusable integration rules, and reject the new scheme. Adding only its verifier, encoding, and registration through the normal upgrade rules must reproduce the shipped consensus rules. An inseparable redesign establishes a new baseline.
- **Verify one year of use.** In each of four consecutive full UTC quarters after activation under the same method, verify at least 100 qualifying transactions across at least 10 UTC days, and either at least 1% of ordinary native transfer transactions on the chain or at least 1,000 qualifying transactions. For quarters 1–2 and 3–4 separately, verify that two independently controlled users or services each used the scheme in both quarters. Separate addresses alone do not show separate control.
- **Use reproducible counts.** Count finalized ordinary native transfer transactions across all schemes for the share. A qualifying transaction is one of these transfers where the added scheme alone authorizes spending and fees through the named path and method, with no legacy bypass. Count batches once and exclude known tests and staged activity from both counts. Cite the dates, data, counting method, and evidence of separate control. If the share is unknown, the 1,000-transaction test still applies. Mark inconclusive evidence as unverified.
- **Keep a dated result.** Keep maturity while the method is open for upgrades and at least one scheme it added still lets users spend and pay fees on its own. Otherwise keep the result as history. Falling volume and retirement of the first qualifying scheme need no retest. Material changes to shared integration, activation, spend, or fee rules require a fresh addition and usage period. A confirmed mainnet failure of shared authorization restarts the usage period after verified repair. Routine fixes preserve the result. Withdraw maturity if the evidence is invalid unless another addition already passed.
- **Keep the pilot separate.** Validate the thresholds on chain data before publishing method maturity. The pilot does not change Level, Progress, or map scores. Mature Progress uses its own usage rule under Finished Additions.

### Level 3 and None

- **Level 3 is every chain that is not Level 1, Level 2, or None.**
- **None means no public path.** The chain has no plan, work, or discussion toward a new scheme on the rated path. It also has no past upgrade that added a new scheme that is still live. Discussion counts only when it comes from core developers or official channels.
- **A scheme added after launch is at least Level 3 evidence, but not proof of Level 2.** A documented upgrade after launch that added a scheme that can spend alone on the rated path shows a path while that path stays live. GateChain's EVM module is the example. Any scheme added after launch, classical or post-quantum, is a reason to test for Level 2. Post-quantum use does not set a level on its own.

### Retiring Paths and Shared Stacks

- **A path set to retire keeps its level until it closes.** Note the retirement in the rating notes. Re-rate when the path closes or when the upgrade process can no longer change it. A stated plan to ship new features elsewhere does not close the path. ZKsync Era is the example. Progress follows the same rule.
- **A chain that follows a stack's upgrades gets the stack's answer.** Code the chain already runs on its rated path is Level evidence, whoever wrote it. An upstream plan counts toward Level or Progress only after the chain documents that it follows the plan or the stack upgrades that cover it. Unichain follows the Superchain upgrades. World Chain has not committed to adopting the stack's plan.

## Progress

- **Progress rates the furthest stage the chain has reached toward a new signing scheme on the rated path.** A current roadmap and a finished addition both count. Use the higher stage. A new roadmap never lowers Progress. `statusNext` names the open work. Independent experiments and post-quantum readiness alone do not count.
- **A new scheme counts toward progress whether it is classical or post-quantum.** For example, a P-256 passkey rollout counts the same as an ML-DSA rollout.
- **Rate a post-quantum plan like any other roadmap.** Use the stage definitions in `src/data/status.ts`. The plan counts only when it adds a scheme that users can spend with on the rated path. Consensus or bridge signatures, research requests, and plans that only freeze or recover old keys do not count.
- **A verifier live for contracts only does not count as a live scheme on the rated path.** Filecoin's P-256 verifier is an example.
- **Years of use of the original scheme alone do not make a chain Mature.**
- **Planned needs a current, published roadmap or proposal that covers how users authorize spending on the rated path.** It need not name the new scheme. An announcement that does not cover this path, or a request for a study, is not a roadmap or proposal. Record it in `keyMilestones`.
- **A Level None chain has progress No Public Plan.**
- **Reapply the Level rules when Level 3 work goes live.** The live change can move the chain to Level 1 or Level 2. If it stays Level 3, rate Progress from the live rollout. A rollout is live only when the new scheme can authorize spending on mainnet. Publishing signatures as data does not count.

### Finished Additions

- **A finished addition is a distinct scheme that first became usable on the rated path after mainnet launch.** A roadmap rollout becomes one when it goes live. Launch schemes, re-encodings of an existing scheme, and verifiers that only contracts can call do not count. This applies at every Level except None.
- **A distinct scheme is a different signature algorithm that the protocol verifies.** A new key encoding, address format, or message hash for the same algorithm is a re-encoding. A replacement algorithm counts once the protocol stops accepting the old one on that path. Monero's switch from MLSAG to CLSAG is the example. A new algorithm counts only where an old-scheme signature cannot spend the same funds. Bitcoin Cash Schnorr fails this test because ECDSA can sign for the same key. Bitcoin Taproot passes because ECDSA cannot spend a Taproot output.
- **The verifier must fit the Level.** At Level 2 and Level 3, the verifier ships in a protocol release that mainnet runs. A built-in verifier that account code calls counts when the protocol runs that code as the account's spend rule. At Level 1, a verifier that any user deploys as the spend rule also counts.
- **A shipped verifier with no confirmed transfer is In Development.** The verifier must be on the rated path in a mainnet protocol release.
- **A qualifying transfer is a finalized native transfer that only finished additions authorize, with the spending account paying the fee.** Several finished additions may sign the same transfer. The destination can be any address, including the sender.
- **Fully Operational needs three facts.** Official chain documentation names the algorithm and explains how to authorize a native transfer with it. Any user can follow a documented mainnet route to fund an account, sign a transfer, and pay its fee. One confirmed qualifying transfer shows that the scheme is live, as defined in the Level section. A confirmed qualifying transfer that misses one of the other facts, or a route open only to selected users, is Partially Live.
- **Mature needs three years of use.** In each of the 12 most recent full UTC quarters, the finished additions on the rated path, counted together, need at least 100 qualifying transfers, with qualifying transfers on at least 10 UTC days. They also need either at least 1% of ordinary native transfers or at least 1,000 qualifying transfers.
- **Count Mature usage reproducibly.** Identify the signing method of each counted transfer. A total for a lock or account type that supports several methods does not count by itself. Count each transfer once and cite the dates, data, and counting method. Exclude only activity that the sender, the chain, or its project documents as a test. Small or automated transfers count. A sample that meets the bar by itself is enough, because it is a lower bound. Proof of separate users is not required. Counts that are missing or unverified leave the chain at Fully Operational.
- **Record the date of the earliest confirmed qualifying transfer in `liveAddition`.** Match it to a `keyMilestones` entry and list the transfer in `sources`. Every chain rated Partially Live, Fully Operational, or Mature needs this field.

## Map Score

- **The map score is Progress points plus a flexibility bonus.** Level 1 gets the full bonus, Level 2 gets half, and Level 3 and None get none. The weights are in `SCORE_WEIGHTS` in `src/data/marketCapChart.ts`.
- **Level 3 earns little at every stage.** Each new scheme on Level 3 needs another structural change, so a Level 3 plan repeats the same method, and years of use of one addition say little about the next. A Mature Level 3 chain scores below a Partially Live Level 2 chain, and a Partially Live Level 3 chain scores below a Level 2 chain In Development.
- **Plans and development on Level 1 and Level 2 earn real credit.** They take more engineering up front.
- **Live and usable schemes earn the most.** The largest step at every level is the move to Partially Live, and the next is the move to Fully Operational.

## Details

- **`currentSchemes` lists the schemes that can spend alone on the rated path.** Name contract-only verifiers separately. Say when code accepts a scheme but no mainnet spend is confirmed.

## Where It Stands

The table's Where It Stands column has two short Title Case labels. `scripts/check-data.mjs` limits each to 36 characters.

- **`statusNow` says what users have today on the rated path.** Use "One Classical Scheme", "Multiple Classical Schemes", "Classical and Post-Quantum Live", or "Post-Quantum Only". Use "Classical Schemes Only" when public sources do not show the count. Count only schemes that `currentSchemes` lists as able to spend alone. Leave out contract-only verifiers and schemes with no confirmed mainnet spend. "Live" in a label has the same meaning as in the Level section.
- **`statusNext` names the furthest current work toward a new scheme on the rated path.** For post-quantum work, use "Post-Quantum" plus the stage, such as "Proposed", "in Development", "Prototype", "on Devnet", "on Testnet", or "Planned". For classical work, or work that prepares for a new scheme, name the kind of work and its stage, such as "Account Abstraction Planned". Say when the work is independent of the chain's developers.
  - Use "Post-Quantum Announced" when the chain announces post-quantum work and the context points to user spending, but the scope is still open. Keep progress at No Public Plan unless other evidence meets a progress stage.
  - Use "No Plan" when no work is public.
  - Use "Post-Quantum via Contracts" when a contract-only path is the only post-quantum option.
  - Use a specific label when the standard set would mislead, such as "Will Follow Bitcoin" or "EraVM Set to Retire".
  - Leave it empty (`null`) when no further work is pending.
- **The labels add detail to Level and Progress and never contradict them.** Keep algorithm names in the expanded details.
