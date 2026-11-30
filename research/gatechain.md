# GateChain

## Rated Path

GateChain has two native paths for spending GT on its base chain. The native transfer and vault API shows Ed25519 keys. Ethereum-compatible accounts use secp256k1 ECDSA. Users choose a path by choosing the account and wallet type.

## Approach

Adding a native scheme requires a consensus upgrade. GateChain's node notices describe an upgrade vote when nodes use the new binary to build blocks. EVM smart wallets can enforce their own signing rules for funds they hold. EIP-7702 delegation still requires authorization from the original ECDSA key.

## Why This Level

Level 2 fits because the protocol supports two schemes that users can choose between and adds new rules by upgrade. The strongest case for a single-scheme rating is that each account type has a fixed scheme and the Ed25519 evidence comes from older API examples. The level rule applies to choices across the protocol. If modern nodes had dropped Ed25519, Level 3 would require a migration plan for the remaining scheme.

## Evidence

> Gate Chain's Account type uses Ethereum's ECDSA secp256k1 curve for keys.

Source: [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet), accessed 2026-11-30.

> "type": "gatechain/PubKeyEd25519"

Source: [GateChain HTTP API](https://www.gatechain.io/docs/api/http), accessed 2026-11-30.

> Users can choose to submit transactions on Gate Chain using either their Ethereum or Cosmos-native wallets.

Source: [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet), accessed 2026-11-30.

> When consensus nodes use the new version binary to assemble a block, a network-wide upgrade vote will be triggered.

Source: [GateChain Node Notices](https://www.gatechain.io/docs/announcements), accessed 2026-11-30.

## Sources

- [GateChain EVM Announcement](https://gateio.medium.com/gatechain-evm-is-now-live-ddb7db771332): Gate describes the Ethereum-compatible module and GT fees on the base chain.
- [GateChain HTTP API](https://www.gatechain.io/docs/api/http): The API gives Ed25519 examples for native transfers and vault operations.
- [GateChain Account Types](https://www.gatechain.io/docs/getting-started/wallet/accounts): The guide distinguishes normal, vault, and Ethereum-compatible accounts.
- [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet): The guide describes wallet choices and identifies the Ethereum-compatible key scheme.
- [GateChain Node Notices](https://www.gatechain.io/docs/announcements): The notices describe node votes, EIP-7702, and separate notices for Gate Layer.
- [GateChain Account Abstraction Guide](https://www.gatechain.io/docs/tools/AccountAbstraction): The guide describes smart wallets and bundlers on GateChain.
- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702): The specification defines delegation authorized by the existing ECDSA key.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo measures a Solidity signature check for EVM wallets.

## Watch List

- [GateChain Node Notices](https://www.gatechain.io/docs/announcements): Read base-chain upgrade notices for changes to accepted key types and vote rules.
- [GateChain HTTP API](https://www.gatechain.io/docs/api/http): Check native send and vault examples for supported public-key types.
- [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet): Check the list of Ethereum and Cosmos wallet options for changes to mainnet support.
- [GateChain Account Abstraction Guide](https://www.gatechain.io/docs/tools/AccountAbstraction): Compare bundler and wallet examples for new contract-level signers.

## Open Questions

- Which supported mainnet node versions accept a native Ed25519 transfer, and are there recent mainnet examples to confirm it?
