# Ethereum

## Rated Path
The rated path is a mainnet ETH transfer from an externally owned account (EOA). The protocol uses secp256k1 ECDSA to identify the sender that spends ETH and pays gas. EIP-7702 delegation leaves the original key in control. The P-256 precompile is for contracts, not native transaction signing.

## Approach
The Ethereum Foundation plans to move user accounts to hash-based signatures. EIP-8141 proposes a new frame transaction type with programmable approval for spending and fees. The Daisugi developer network tests leanSPHINCS inside frame transactions. EIP-8164 proposes a different new transaction type that would permanently replace the ECDSA key with an ML-DSA-44 key.

## Why This Level
Level 3 applies. The first rule that needs a new design is how a transaction proves who can spend. EIP-8141 adds a transaction type that can authorize spending and fees without recovering an ECDSA sender. EIP-8164 also calls for a new transaction type. Neither proposal plugs into the live sender rule.

An ERC-4337 smart account can use a custom verifier. Inclusion still requires a bundler to sign a separate base-layer transaction. EIP-7702 accounts retain the original ECDSA key. A Solidity ML-DSA-44 check used about 1.2 million gas in a benchmark. That measures only the verifier.

## Evidence
> EIP-7702 brought code delegation to EOAs but retained ECDSA over secp256k1 as the sole native authentication mechanism.

Source: [EIP-8164: Native Key Delegation for EOAs](https://eips.ethereum.org/EIPS/eip-8164), accessed 2026-11-30.

> it provides a native off-ramp from the elliptic curve based cryptographic system used to authenticate transactions today, to post-quantum (PQ) secure systems.

Source: [EIP-8141: Frame Transaction](https://eips.ethereum.org/EIPS/eip-8141), accessed 2026-11-30.

> Wallets give users a straightforward way to move to hash-based signatures

Source: [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0), accessed 2026-11-30.

> Today it is an Ethereum-compatible devnet where accounts can sign with hash-based signatures instead of ECDSA.

Source: [Contributing to Daisugi: Ethereum's first post-quantum devnet](https://research.projecteleven.com/articles/contributing-to-daisugi-post-quantum-devnet), accessed 2026-11-30.

> One verification costs 1,226,311 gas.

Source: [fireblocks-labs/evm-ml-dsa-verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier), accessed 2026-11-30.

> A new EIP-2718 transaction with type `FRAME_TX_TYPE` is introduced.

Source: [EIP-8141: Frame Transaction](https://eips.ethereum.org/EIPS/eip-8141), accessed 2026-11-30.

> A separate proposal is needed to apply a corresponding restriction to the `ecRecover` precompile.

Source: [EIP-7851: Code-Controlled EOA Delegation](https://eips.ethereum.org/EIPS/eip-7851), accessed 2026-12-02. The draft lets wallet code permanently disable an account's ECDSA key. Token contracts that check ECDSA signatures directly, such as `permit`, would still accept the old key.

## Sources
- [Pectra Mainnet Announcement](https://blog.ethereum.org/2025/04/23/pectra-mainnet): Pectra included EIP-7702, and the owner of the EOA can always replace or revoke a delegation with the original key.
- [Fusaka Mainnet Announcement](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement): Fusaka added the secp256r1 (P-256) precompile through EIP-7951 and described network upgrades as hard forks that node operators must adopt.
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0): The Ethereum Foundation plans to move consensus, user accounts, and blobs to hash-based cryptography.
- [PQAI #1: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1): The Ethereum Foundation recommends Keccak-256 as the hash for Ethereum's hash-based cryptography.
- [Post-Quantum Ethereum](https://pq.ethereum.org/): The EF Post-Quantum team's roadmap places post-quantum signature precompiles and post-quantum transactions on the execution-layer track and names account abstraction as the migration strategy.
- [Contributing to Daisugi](https://research.projecteleven.com/articles/contributing-to-daisugi-post-quantum-devnet): Daisugi runs leanSPHINCS account signatures in frame transactions, with signature sizes, calldata costs, and EVM verification measurements.
- [daisugi-devnet-0 spec](https://github.com/ethpandaops/daisugi-devnets/blob/master/docs/daisugi-devnet-0-spec.md): The devnet activates EIP-8141, EIP-8250, and EIP-8288 and states that Daisugi is not a scheduled mainnet fork.
- [EIP-8141: Frame Transaction](https://eips.ethereum.org/EIPS/eip-8141): The draft defines frame transactions, the `APPROVE` opcode, and the protocol-validated signature schemes (secp256k1, P-256, and arbitrary).
- [EIP-8081: Hardfork Meta - Hegotá](https://eips.ethereum.org/EIPS/eip-8081): Tracks fork inclusion for frame transactions and verifier proposals.
- [EIP-8052: Precompile for Falcon support](https://eips.ethereum.org/EIPS/eip-8052): The draft proposes Falcon-512 precompiles at about 3,000 gas per verification.
- [EIP-8355: Precompiles for ML-DSA Verification](https://eips.ethereum.org/EIPS/eip-8355): The draft proposes ML-DSA-44, ML-DSA-65, and ML-DSA-87 precompiles.
- [EIP-8164: Native Key Delegation for EOAs](https://eips.ethereum.org/EIPS/eip-8164): The draft proposes a permanent native move from ECDSA to ML-DSA-44 keys and states that ECDSA is the sole native authentication mechanism today.
- [ERC-4337: Account Abstraction Using Alt Mempool](https://eips.ethereum.org/EIPS/eip-4337): Smart accounts validate user operations with their own logic, which allows different signature schemes without a fork.
- [fireblocks-labs/evm-ml-dsa-verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier): An unaudited Solidity ML-DSA-44 verifier costs 1,226,311 gas per verification, before the 21,000 base cost and calldata.
- [Cointrol-Limited/QuantumAccount](https://github.com/Cointrol-Limited/QuantumAccount): An ERC-4337 account verifies Falcon signatures. The README reports one mainnet transaction with an older Keccak variant and about 4.7 million gas for the current SHAKE256 Falcon-512 version.
- [EIP-7851](https://eips.ethereum.org/EIPS/eip-7851): Draft that lets an account permanently disable its ECDSA key.

## Watch List
- [EIP-8081 commit history](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8081.md): Check the Hegotá inclusion lists and activation table for EIP-8141 status changes, post-quantum verifier EIPs, and mainnet timestamps.
- [EIP-8141 commit feed](https://github.com/ethereum/EIPs/commits/master/EIPS/eip-8141.md.atom): Watch for new protocol-validated signature schemes in the reserved scheme range and changes to verification gas limits.
- [EIPs folder](https://github.com/ethereum/EIPs/tree/master/EIPS): Check the status lines of EIP-8052, EIP-8355, EIP-8164, and EIP-8288, and look for new post-quantum signature or transaction proposals.
- [Ethereum Foundation blog feed](https://blog.ethereum.org/en/feed.xml): Watch the PQAI series and mainnet upgrade announcements for scheme choices, devnets, and fork schedules.
- [Post-Quantum Ethereum](https://pq.ethereum.org/): Check the roadmap table and the "Last updated" line for changes to the execution-layer milestones.
- [daisugi-devnets commit feed](https://github.com/ethpandaops/daisugi-devnets/commits/master.atom): Watch for new devnet specs, signature scheme changes, and added client implementations.
- [fireblocks-labs/evm-ml-dsa-verifier](https://github.com/fireblocks-labs/evm-ml-dsa-verifier): Check the README for new gas figures or audit results that change the contract-wallet cost case.

## Open Questions
- What is the full cost of a matched Ethereum transfer from a contract wallet with a hash-based verifier and no classical fallback key?
- Which verifier proposals, if any, will ship with frame transactions?
- EIP-8164 and EIP-8141 both claim transaction type `0x06`. EIP-8164 does not appear in any EIP-8081 list, so its future is unclear.
- Once EIP-8141 activates, accounts can change schemes by swapping verification code, and protocol-validated schemes would no longer be limited to secp256k1 and P-256 if aggregation EIPs add hash-based entries. Re-check the level rule at activation.
- The sources give different completion targets. The Ethereum Foundation blog gives one target year and a later internal deadline, while Project Eleven and the EF Post-Quantum page give only the later year.
- The Cointrol README does not state the year of its mainnet transaction and points to a Discord channel for verification instructions, so the pilot could not be confirmed from a primary page.
