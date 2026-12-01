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
- **Level 2 counts distinct native schemes, even on the same curve.** For example, Bitcoin's ECDSA and Schnorr count as two.
- **A built-in verifier that only contracts can call does not make a chain Level 2.** Examples are P-256 precompiles such as RIP-7212 and EIP-7951. The native transaction signer decides the level. Base and Optimism set this pattern.
- **EIP-7702 delegation does not add a scheme.** The original ECDSA key keeps control of the account.
- **Level 3 needs an official plan for the chain itself.** An official roadmap item, a proposal under active work, or a testnet counts. A chain that inherits a stack, such as the OP Stack, gets the stack's plan only if it follows the stack's upgrades. Unichain follows the Superchain upgrades. World Chain has not committed to adopting the plan.

## Progress

- Progress measures the chain's own roadmap toward adding new schemes. Post-quantum readiness alone does not count.
- A new scheme counts toward progress whether it is classical or post-quantum. For example, a P-256 passkey rollout counts the same as an ML-DSA rollout.
- Years of use of the original scheme alone do not make a chain Mature.
- A scheme added long ago, with no further roadmap, does not keep progress high. Cronos POS added P-256 in 2021 and has no further plan, so its progress is No Plan.
- A Level None chain has progress No Plan. A Level 3 chain cannot be Partially Live or higher.
- A verifier live for contracts only does not count as a live scheme on the rated path. Filecoin's P-256 verifier is an example.
