# Nervos Network

## Rated Path

The rated path is the lock script that controls a cell holding CKB. Validators run the lock to authorize spending the cell. A transaction can pay its fee with CKB from cells under that same lock, with no default-key signature.

## Approach

Anyone can publish a compiled RISC-V verifier and use it as the lock on new cells. Users choose it when they send funds to those cells. A data hash can pin the verifier binary and VM version. Mainnet locks include the default secp256k1 lock, Omnilock (Bitcoin, Ethereum, Dogecoin, EOS, and Tron signing methods), a Schnorr lock, the JoyID P-256 passkey lock, and an audited SLH-DSA lock. SPHINCS+ and SLH-DSA name the same lock here, because FIPS 205 standardized SPHINCS+ as SLH-DSA. ML-DSA, Falcon, SHRINCS, and a hybrid HAETAE and QR-UOV lock run on testnet.

## Why This Level

Level 1 applies. The cell’s own lock is the spend rule, so a user can add a verifier with no vote or network upgrade. Mainnet replay measured the JoyID lock at about 6.8 million cycles versus about 1.6 million for the default lock. A documented SLH-DSA spend paid a size-based fee and used a lock variant that fits the default transaction pool cycle limit. Setup costs and inclusion under heavy cycle demand remain open.

The mainnet SLH-DSA lock is referenced by type hash. Its [code cell](https://explorer.nervos.org/transaction/0x4598d00df2f3dc8bc40eee38689a539c94f6cc3720b7a2a6746736daa60f500a) sits under a secp256k1 multisig, so its maintainers can upgrade the code as a precaution against bugs. Under the precedents, a maintainer key on shared script code is treated like the chain's own upgrade process and does not fail the live test. A user can remove the path by pinning the code by data hash. As of 2026-12-02, no mainnet cell does so.

## Evidence

> The signature algorithm and hash function used in the Lock Script are not hardcoded by the CKB protocol.

Source: [Nervos: Lock Script](https://docs.nervos.org/docs/tech-explanation/lock-script), accessed 2026-11-30.

> The network does not fork. Old addresses continue to function. The upgrade is permissionless and can occur gradually over time.

Source: [Nervos: Native Quantum Resistance](https://docs.nervos.org/docs/ckb-features/native-quantum-resistance), accessed 2026-11-30.

> This means the Script expects the exact binary content of the code to be present in one of the transaction’s `cell_deps`.

Source: [Nervos: Data Hash vs. Type Hash](https://docs.nervos.org/docs/tech-explanation/data-type-diff#data-hash), accessed 2026-11-30.

> JoyID is about 6.8M per group, four times that.

Source: [Mainnet Script Replay](https://talk.nervos.org/t/what-recent-mainnet-transactions-cost-in-cycles-script-by-script/11245/2), accessed 2026-11-30.

## Sources

- [Lock Script](https://docs.nervos.org/docs/tech-explanation/lock-script): Explains how a lock defines cell ownership and verifies a spend.
- [Native Quantum Resistance](https://docs.nervos.org/docs/ckb-features/native-quantum-resistance): Describes permissionless lock deployment and gives verification benchmarks.
- [Data Hash vs. Type Hash](https://docs.nervos.org/docs/tech-explanation/data-type-diff): Explains immutable and upgradeable code references.
- [Lina Mainnet Announcement](https://talk.nervos.org/t/nervos-ckb-lina/3857): Records the launch of the network.
- [Omnilock RFC](https://github.com/nervosnetwork/rfcs/blob/master/rfcs/0042-omnilock/0042-omnilock.md): Lists Omnilock signing methods and its mainnet deployment.
- [Nostr Lock](https://docs.nervos.org/docs/ecosystem-scripts/nostr-lock): Documents a mainnet lock that verifies Schnorr signatures.
- [JoyID CKB Contract](https://docs.joyid.dev/guide/ckb/smart-contract): Documents P-256 passkey verification in a CKB lock.
- [JoyID Mainnet Launch](https://talk.nervos.org/t/ckb-weekly/7306/20): Records the wallet launch on mainnet.
- [Mainnet Script Replay](https://talk.nervos.org/t/what-recent-mainnet-transactions-cost-in-cycles-script-by-script/11245/2): Measures JoyID and default lock execution in production transactions.
- [Quantum-Resistant Lock Repository](https://github.com/nervosnetwork/quantum-resistant-lock-script): Records the audit, deployment, and cycle benchmarks.
- [Cryptape Deployment Confirmation](https://github.com/cryptape/quantum-resistant-lock-script/pull/16#issuecomment-3741299931): Identifies the mainnet deployment.
- [SLH-DSA Lock Audit](https://scalebit.xyz/reports/20251216-Quantum-Resistant-Lock-Script-Final-Audit-Report.pdf): Records the ScaleBit audit of the SLH-DSA lock.
- [Quantum Purse](https://github.com/quantumpurse/quantum-purse/releases/tag/v0.3.0): Records the first mainnet build of a wallet for holding and spending CKB with SLH-DSA.
- [Cells Mainnet Spend](https://talk.nervos.org/t/post-quantum-ownership-on-ckb-without-changing-your-contract-notes-from-cells/10797): Identifies a fee-paying mainnet spend, its size, and the verified lock binary.
- [CKB Node Configuration](https://raw.githubusercontent.com/nervosnetwork/ckb/develop/resource/ckb.toml): Lists the default transaction-pool verification cycle limit.
- [Transaction Size and Cycle Discussion](https://talk.nervos.org/t/what-s-the-max-size-and-max-cycles-of-a-tx/7167/2): Distinguishes block limits from transaction-pool limits.
- [ML-DSA Lock Prototype](https://talk.nervos.org/t/a-second-post-quantum-lock-for-ckb-ml-dsa-beside-sphincs-checked-and-measured/11217): Reports testnet spends and measurements for a second post-quantum signature family.
- [SHRINCS Lock Prototype](https://talk.nervos.org/t/shrincs-324-byte-stateful-post-quantum-signatures/10740): Records a testnet implementation of a stateful signature scheme.
- [ML-DSA and Falcon Locks](https://github.com/toastmanAu/ckb-mldsa-lock): Documents ML-DSA and Falcon locks on testnet.
- [Hybrid Post-Quantum Lock](https://github.com/jordanmack/ckb-hybrid-pq-lock): Documents a testnet lock that requires both HAETAE and QR-UOV signatures.
- [SLH-DSA Lock Code Cell](https://explorer.nervos.org/transaction/0x4598d00df2f3dc8bc40eee38689a539c94f6cc3720b7a2a6746736daa60f500a): Holds the upgradable lock code under a secp256k1 multisig.
- [January Mainnet SLH-DSA Spend](https://explorer.nervos.org/transaction/0x053411de7a484d75a2f35402c5f621acc07f30eb43a0880ba67ad60f87c7013d): Records the input that used the SLH-DSA lock and its 45,392-shannon fee.

## Watch List

- [CKB Node Releases](https://github.com/nervosnetwork/ckb/releases.atom): Check the release feed for virtual machine changes and transaction limits.
- [CKB RFCs](https://github.com/nervosnetwork/rfcs/pulls): Check pull requests for lock, witness, and signature standards.
- [Quantum-Resistant Lock Repository](https://github.com/nervosnetwork/quantum-resistant-lock-script/commits/main/): Check commits for audits, deployment changes, and measured costs.
- [Nervos Talk](https://talk.nervos.org/latest.rss): Check the feed for independent measurements and mainnet spends with custom locks.
- [Quantum Purse Releases](https://github.com/quantumpurse/quantum-purse/releases.atom): Check the release feed for signer support and recovery tools.

## Open Questions

- When will the SLH-DSA lock code be made non-upgradable, or will users pin it by data hash?
- Do mainstream wallets support a version of the SLH-DSA lock pinned by data hash?
- What fees and cycle counts do ordinary transfers with multiple lock groups incur under SLH-DSA and newer lock designs?
