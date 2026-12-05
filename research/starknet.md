# Starknet

## Rated Path

The rated path is a native `INVOKE` from an account that holds STRK. The sequencer runs the account’s `__validate__` before `__execute__`. The protocol charges the fee to that account, so no separate wallet or signature is required.

## Approach

The account code selects the verifier. Starknet v0.12.3 added P-256 operations that account code can call during validation. Argent’s account can use a P-256 passkey as its sole owner, with no Stark signer or guardian. An account can also use its own Cairo verifier if it fits the declaration and validation limits.

## Why This Level

Level 2 reuses native `INVOKE` validation through `__validate__` and the standard fee debit from the submitting account. The version notes record the P-256 upgrade. The Argent account code and example show a passkey-only setup under the same rules.

The strongest case for Level 1 is that any user can deploy Cairo verifier code. An experimental Falcon-512 account sent STRK and paid its own fee through native validation. Full-transfer fees and timely inclusion under heavy demand remain open. A prepared-key ML-DSA-44 implementation fits the validation cap in a benchmark. The measured SLH-DSA-SHAKE-128s implementation exceeds the cap. Practical support across representative schemes remains open.

## Evidence

> Starknet's account structure is inspired by Ethereum's EIP-4337 where smart contract accounts with arbitrary verification logic are used instead of EOAs.

Source: [Starknet Accounts](https://docs.starknet.io/learn/protocol/accounts), accessed 2026-11-30.

> You cannot use more than 100,000,000 gas

Source: [Starknet Account Validation Limits](https://docs.starknet.io/learn/protocol/accounts#limitations), accessed 2026-11-30.

> Support for `secp256r1` syscalls in the Starknet OS.

Source: [Starknet Version Notes](https://docs.starknet.io/learn/cheatsheets/version-notes), accessed 2026-11-30.

> Programmable account validation lets a new account implementation adopt a post-quantum signature verifier without a breaking protocol change.

Source: [StarkWare Account Migration Register](https://quantum.starkware.co/roadmap?record=R2#surface-reader), accessed 2026-11-30.

> An account running OpenZeppelin's experimental Falcon512ShakeDirectAccount implementation sent 0.01 STRK in a successful Starknet Mainnet transaction.

Source: [StarkWare Falcon-512 Account Record](https://quantum.starkware.co/roadmap?record=R2#surface-reader), accessed 2026-11-30.

The [mainnet transaction](https://voyager.online/tx/0x72ae4404b44ad78de65bdc460f8cc87fea4a15ce93e07a37c6a68e9adb0a4b3) succeeded in block 12,156,522 on 2026-07-22. It used 63,932,548 L2 gas and 224 L1 data gas, and the Falcon account paid 1.926 STRK with no paymaster. A [basic STRK transfer](https://voyager.online/tx/0x39740ec7075e3c0dacda34d0202e2dd1baa8f6906df76f20f11b9adea296369) about 15 minutes earlier used 1,247,040 L2 gas. The Falcon transfer used about 51 times as much L2 gas. Accessed 2026-12-02.

Repricing the Falcon transfer’s L2 gas at the median and highest prices in a [public RPC](https://starknet-rpc.publicnode.com) sample from 2026-09-04 to 2026-12-02 gives about 1.39 and 2.81 STRK for that component. At the [fixed 2026-12-02 quote](https://coins.llama.fi/prices/historical/1796212800/coingecko:starknet) of $0.02659 per STRK, that is about $0.04 and $0.07. These estimates cover L2 gas alone. Inclusion at those fees remains open.

> The fee for a transaction is charged atomically with the transaction execution on L2

Source: [Starknet Fees](https://docs.starknet.io/learn/protocol/fees), accessed 2026-11-30.

> `guardian: new CairoOption(CairoOptionVariant.None),`

Source: [Argent Passkey Account Example](https://raw.githubusercontent.com/argentlabs/argent-contracts-starknet/c30f61c5b43e12fb88ea64dcdad9649033685d83/examples/webauthn/src/lib/poc.ts#L128-L146), accessed 2026-11-30.

## Sources

- [Starknet Accounts](https://docs.starknet.io/learn/protocol/accounts): Explains native validation, deployment, and the limits on account code.
- [Starknet Version Notes](https://docs.starknet.io/learn/cheatsheets/version-notes): Lists the P-256 operations added by v0.12.3.
- [Cairo ECDSA Reference](https://docs.starknet.io/build/corelib/core-starknet-secp256_trait): Describes the secp256k1 and P-256 operations available to account code.
- [Braavos Hardware Signer](https://braavos.app/hardware-signer-innovative-security-feature-for-crypto-wallets/): Describes a P-256 wallet and its separate recovery rule.
- [OpenZeppelin Cairo Accounts](https://docs.openzeppelin.com/contracts-cairo/4.x/accounts): Describes the different account implementations and their signing rules.
- [OpenZeppelin STARK Account Source](https://raw.githubusercontent.com/OpenZeppelin/cairo-contracts/v4.0.1/packages/account/src/account.cairo): Shows STARK-curve verification in native account validation.
- [OpenZeppelin Ethereum-Key Account Source](https://raw.githubusercontent.com/OpenZeppelin/cairo-contracts/v4.0.1/packages/account/src/eth_account.cairo): Shows Ethereum-key verification in native account validation.
- [StarkWare Falcon-512 Account Record](https://quantum.starkware.co/roadmap?record=R2#surface-reader): Identifies the mainnet demonstration and states its limits.
- [OpenZeppelin Cairo v4.1.0-rc.0](https://github.com/OpenZeppelin/cairo-contracts/releases/tag/v4.1.0-rc.0): Lists Falcon-512 verifiers and account presets.
- [StarkWare Post-Quantum Signature Benchmarks](https://quantum.starkware.co/research/post-quantum-signatures): Reports gas measurements for Cairo implementations of Falcon, ML-DSA, and SLH-DSA.
- [Hybrid Account Benchmarks](https://github.com/0xjuno/starknet-pq-account/blob/main/bench/pf04/README.md): Separates local validation measurements from full Sepolia transactions and shows why declaration size matters. See also the [raw file](https://raw.githubusercontent.com/0xjuno/starknet-pq-account/main/bench/pf04/README.md).
- [Provably Fast ML-DSA-44 Benchmark](https://postquantum.provably.fast/mldsa#in-an-account): Reports validation and setup costs when the account stores work specific to its public key.
- [Provably Fast SLH-DSA-128s Benchmark](https://postquantum.provably.fast/slhdsa): Compares the SHAKE-128s verifier cost with the account validation cap.
- [Starknet Fees](https://docs.starknet.io/learn/protocol/fees): Describes the native fee debit from the submitting account.
- [Argent Signer Types](https://raw.githubusercontent.com/argentlabs/argent-contracts-starknet/c30f61c5b43e12fb88ea64dcdad9649033685d83/docs/signers_and_signatures.md): Lists P-256 and WebAuthn as account signer types.
- [Argent Passkey Account Example](https://raw.githubusercontent.com/argentlabs/argent-contracts-starknet/c30f61c5b43e12fb88ea64dcdad9649033685d83/examples/webauthn/src/lib/poc.ts#L128-L146): Sets a WebAuthn owner and no guardian.
- [Argent Account Deployments](https://raw.githubusercontent.com/argentlabs/argent-contracts-starknet/c30f61c5b43e12fb88ea64dcdad9649033685d83/deployments/account.txt): Lists the account class on mainnet.
- [Falcon-512 Mainnet Transaction](https://voyager.online/tx/0x72ae4404b44ad78de65bdc460f8cc87fea4a15ce93e07a37c6a68e9adb0a4b3): Records the Falcon account paying its own fee.
- [Starknet v0.12.3 Rollout Schedule](https://community.starknet.io/t/starknet-next-versions-v0-12-3-v0-13-0-and-sepolia-testnet-migration/106529): Gives separate target dates for Goerli and mainnet.
- [P-256 Account Transfer](https://starkscan.co/tx/0x35ed7bab8d6070da09e005ae7560c18e698bf6e4c841e94792343974cb1381d): On December 25, 2024, in block 1,012,855, Cartridge Controller account `0x56b831c1…f38a` sent 0.00048 ETH and paid its own fee with no paymaster. Its deploy calldata sets one WebAuthn P-256 owner and no guardian, and it added no owner before the transfer. The Controller verifies P-256 with the built-in `Secp256r1` syscall. A second account sent 120.89 STRK on December 30, 2024. Both are V1 transactions. Cartridge documents the route, and Starknet’s own docs do not, so the rating is Partially Live.

## Watch List

- [Starknet Version Notes](https://docs.starknet.io/learn/cheatsheets/version-notes): Check release entries for new verification operations and validation rules.
- [Starknet Improvement Proposals](https://github.com/starknet-io/SNIPs/tree/main/SNIPS): Check new proposals for account validation and key migration standards.
- [OpenZeppelin Cairo Releases](https://github.com/OpenZeppelin/cairo-contracts/releases): Look for stable account presets, audit links, and new verifier schemes.
- [StarkWare Account Migration Register](https://quantum.starkware.co/roadmap?surface=accounts#surface-reader): Check account records for audited implementations, mainnet migrations, and wallet support.
- [Sequencer Resource Constants](https://github.com/starkware-libs/sequencer/tree/main/crates/blockifier/resources): Compare each version's validation and class limits.

## Open Questions

- What does it cost to declare and deploy a custom account, and how long does setup take? How do full transfer fees and inclusion times compare with a built-in signer under ordinary and heavy demand?
- Can a full mainnet spend confirm the prepared-key ML-DSA-44 measurement? The prepared-key benchmark contradicts the claim that ML-DSA-44 necessarily exceeds the validation limit.
- Can SLH-DSA-SHAKE-128s fit the validation limit without a cheaper protocol operation?
- Is there an audited migration that keeps the existing address and can remove the legacy signing path?
- Does the deployed Cartridge Controller class `0x511dd75d…` match the GitHub source used here? Can its owner approve sessions that use Stark keys?
- Does any official Starknet document explain how to send a native transfer from a P-256-only account?
