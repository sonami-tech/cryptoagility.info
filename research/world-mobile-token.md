# World Mobile Token

## Rated Path

A normal World Mobile Chain account signs to send native WMTx and pay for gas in WMTx. Base handles settlement. Bridge and operator keys have separate rules.

## Approach

The explorer records a native type-2 transfer, which uses secp256k1 ECDSA under EIP-1559. A new native signer would need a chain upgrade. World Mobile's ML-DSA-65 announcement covers logs, node sessions, and attestations. The payments discussion identifies a risk and gives no change to the wallet spend rule.

## Why This Level

None fits the native path. The strongest case for Level 1 is a smart account that runs custom verifiers in Stylus, which is enabled on World Mobile Chain. The published Stylus ML-DSA-44 transfer used 297,724 gas on ApeChain. An ordinary WMTx transfer used 21,000 gas. Neither the ApeChain transfer nor an isolated verifier benchmark establishes a whole WMTx spend at near-native cost under normal limits.

## Evidence

> "type":2

> "gas_used":"21000"

Source: [Native WMTx Transfer](https://explorer.worldmobile.io/api/v2/transactions/0x3f217cd9ed01f53c2dda48ddb64972dd6002d6553f461383129680cc8616a7e1), accessed 2026-11-30.

> 0x0000000000000000000000000000000000000000000000000000000000000003

Source: [World Mobile Chain Mainnet RPC](https://worldmobilechain-mainnet.g.alchemy.com/public), accessed 2026-11-30. At block `0x24ff144`, `eth_call` to ArbWasm (`0x0000000000000000000000000000000000000071`) with `0xa996e0c2` returned Stylus version 3.

> Quantum threats will touch every layer: -DNS -Messaging -Payments -IoT endpoints

Source: [World Mobile Chain on Quantum Risks](https://x.com/wmchain/status/1980313713870795060), accessed 2026-11-30.


> WMTx, the native utility token of World Mobile Chain, acts as a gas token for every transaction and provides end-user utility through staking and governance.

Source: [World Mobile Chain](https://worldmobilegroup.com/the-chain), accessed 2026-11-30.

> An EVM-compatible Layer 3, built on Base, enabling fast, secure and affordable transactions, with easy-to-deploy decentralized applications.

Source: [World Mobile Chain](https://worldmobilegroup.com/the-chain), accessed 2026-11-30.

> The `signature_y_parity, signature_r, signature_s` elements of this transaction represent a secp256k1 signature over `keccak256(0x02 || rlp([chain_id, nonce, max_priority_fee_per_gas, max_fee_per_gas, gas_limit, destination, amount, data, access_list]))`.

Source: [EIP-1559: Fee Market Change](https://eips.ethereum.org/EIPS/eip-1559), accessed 2026-11-30.

> a deployed Kernel account used 297,724 gas on ApeChain

Source: [Qanary Benchmarks](https://raw.githubusercontent.com/RaYYeR220/qanary/main/BENCHMARKS.md), accessed 2026-11-30.

## Sources

- [World Mobile Chain Mainnet RPC](https://worldmobilechain-mainnet.g.alchemy.com/public): Confirms that the ArbWasm precompile exposes Stylus on mainnet.
- [ArbWasm Interface](https://github.com/OffchainLabs/nitro-precompile-interfaces/blob/7e88c8cc53c2e96201a23c638f1536557b9cb68b/ArbWasm.sol): Defines the Stylus version query.
- [World Mobile Chain on Quantum Risks](https://x.com/wmchain/status/1980313713870795060): Includes payments among future risks without specifying a wallet migration.
- [World Mobile Chain on Operator Signatures](https://x.com/wmchain/status/1980313709399490700): Identifies ML-DSA-65 uses in the operator infrastructure.
- [World Mobile Chain](https://worldmobilegroup.com/the-chain): Identifies the chain, its settlement chain, and native WMTx.
- [World Mobile Chain Mainnet Announcement](https://x.com/wmchain/status/1954956880754905183): Identifies the mainnet and Base bridge.
- [Native WMTx Transfer](https://explorer.worldmobile.io/api/v2/transactions/0x3f217cd9ed01f53c2dda48ddb64972dd6002d6553f461383129680cc8616a7e1): Records a basic type-2 native transfer.
- [EIP-1559: Fee Market Change](https://eips.ethereum.org/EIPS/eip-1559): Specifies the signature for type-2 transactions.
- [World Mobile Chain Operator Signing Announcement](https://x.com/wmchain/status/1980313715682734498): Describes uses of ML-DSA-65 in infrastructure.
- [Arbitrum Precompile Reference](https://docs.arbitrum.io/arbitrum-essentials/precompiles/reference): Documents the ArbWasm Stylus version query.
- [Fireblocks Solidity ML-DSA Verifier](https://raw.githubusercontent.com/fireblocks-labs/evm-ml-dsa-verifier/main/README.md): Measures Solidity verification costs.
- [Qanary Benchmarks](https://raw.githubusercontent.com/RaYYeR220/qanary/main/BENCHMARKS.md): Separates isolated Stylus checks from an ApeChain native transfer.
- [Draft EIP-8051](https://eips.ethereum.org/EIPS/eip-8051): Proposes an Ethereum ML-DSA verifier, a separate protocol decision.

## Watch List
- [World Mobile Blog](https://worldmobile.io/blog): Check chain announcements for a wallet migration plan or a signature rule change.
- [World Mobile Chain Announcements](https://x.com/wmchain): Check for upgrade notices and distinguish wallet changes from operator key changes.
- [World Mobile Explorer](https://explorer.worldmobile.io/): Check transaction records and gas used for a full custom-signature WMTx spend.
- [Arbitrum Nitro Releases](https://github.com/OffchainLabs/nitro/releases): Check for upstream Stylus and signature changes, then confirm whether World Mobile Chain adopts them.

## Open Questions
- What does a full custom-signature WMTx transfer cost under ordinary mainnet limits, including fee payment?
