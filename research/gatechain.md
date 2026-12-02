# GateChain

## Rated Path

The rated path is a base-layer transfer of GT. The native API shows Ed25519 on standard transfers. The wallet guide documents secp256k1 and says an Ethereum wallet can submit EIP-712 signatures inside native Cosmos transactions. GateLayer is a separate chain and is not rated here.

## Approach

GateChain added its EVM module in the Meteora upgrade. The public client SDK puts a typed public key in the standard transaction signature and identifies the first signer as the fee payer. GateChain documents an upgrade vote when nodes start using the new binary to make blocks.

## Why This Level

Level 3 applies. The Meteora upgrade in 2021 added EVM accounts that sign with secp256k1 and pay GT gas, beside native Ed25519 accounts. That past structural addition shows a path. The strongest case for Level 2 is the shared transaction envelope in the wallet guide and SDK. It does not show that the node uses the same spend and fee checks for both key types, and the official node repository supplies only compiled binaries. Level 2 needs positive evidence, so it does not apply.

## Evidence

> Gate Chain's Account type uses Ethereum's ECDSA secp256k1 curve for keys.

Source: [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet), accessed 2026-11-30.

> "type": "gatechain/PubKeyEd25519"

Source: [GateChain HTTP API](https://www.gatechain.io/docs/api/http), accessed 2026-11-30.

> Users can choose to submit transactions on Gate Chain using either their Ethereum or Cosmos-native wallets.

Source: [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet), accessed 2026-11-30.

> When consensus nodes use the new version binary to assemble a block, a network-wide upgrade vote will be triggered.

Source: [GateChain Node Notices](https://www.gatechain.io/docs/announcements), accessed 2026-11-30.

> Packing the transaction into a native Cosmos transaction (including the signature), and broadcasting the transaction to the chain

Source: [GateChain Wallet Guide](https://www.gatechain.io/docs/getting-started/wallet/create-wallet), accessed 2026-11-30.

> NOTE: the first signature is the fee payer (Signatures must not be nil).

Source: [GateChain SDK Standard Transaction](https://raw.githubusercontent.com/gatechain/gatechainsdk/main/gatechain/auth/stdtx.go), accessed 2026-11-30.

> 2021.3.11: Meteora on Mainnet , the main network was upgraded to v1.0.7, officially supporting smart contracts

Source: [GateChain EVM Launch](https://gateio.medium.com/gatechain-evm-is-now-live-ddb7db771332), accessed 2026-12-01.

> We use the repository to store historical versions of the compiled node binary file for the time being.

Source: [GateChain Node Binaries](https://github.com/gatechain/node-binary#manual-installation), accessed 2026-11-30.

## Sources

- [GateChain SDK Standard Transaction](https://raw.githubusercontent.com/gatechain/gatechainsdk/main/gatechain/auth/stdtx.go): Shows the typed public key and the first-signature fee rule in the client SDK.
- [GateChain Node Binaries](https://github.com/gatechain/node-binary): Provides node binaries and configuration, not consensus validation source.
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

- Does the node use the same signer and fee checks for Ed25519 transfers and secp256k1 signatures packed into native transactions?
- Which supported mainnet node versions accept a native Ed25519 transfer, and are there recent mainnet examples to confirm it?
