# World Mobile Token

## Rated Path

The rated path is the signature that authorizes spending native WMTx on World Mobile Chain. WMTx pays for transactions on that chain. The Base bridge and operator authentication are separate from native spending.

## Approach

World Mobile Chain uses EVM transaction rules. Its explorer records a plain native transfer of type 2, which uses secp256k1 ECDSA under EIP-1559. Adding a native wallet signature scheme would require a chain upgrade. The operator signing announcement describes infrastructure uses such as node sessions and logs. It does not specify a wallet migration.

## Why This Level

This meets the None rule. The native account path uses one scheme and has no documented official migration plan. The strongest case for a higher level is Level 1 through a smart account that holds WMTx behind a custom verifier. Published Stylus benchmarks include a native transfer on ApeChain and isolated verifier measurements. They do not establish a practical full spend on World Mobile Chain.

## Evidence

> WMTx, the native utility token of World Mobile Chain, acts as a gas token for every transaction and provides end-user utility through staking and governance.

Source: [World Mobile Chain](https://worldmobilegroup.com/the-chain), accessed 2026-11-30.

> An EVM-compatible Layer 3, built on Base, enabling fast, secure and affordable transactions, with easy-to-deploy decentralized applications.

Source: [World Mobile Chain](https://worldmobilegroup.com/the-chain), accessed 2026-11-30.

> The `signature_y_parity, signature_r, signature_s` elements of this transaction represent a secp256k1 signature over `keccak256(0x02 || rlp([chain_id, nonce, max_priority_fee_per_gas, max_fee_per_gas, gas_limit, destination, amount, data, access_list]))`.

Source: [EIP-1559: Fee Market Change](https://eips.ethereum.org/EIPS/eip-1559), accessed 2026-11-30.

## Sources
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
- Which Stylus features and limits does World Mobile Chain expose, and can a permissionless smart account use them for a full WMTx spend at practical cost?
