# TON

## Rated Path
The rated path is spending from a TON wallet contract. The contract controls the account balance and can choose which verifier authorizes spending. Standard wallets such as Wallet V5 and WalletTg use Ed25519. A custom wallet can use the built-in P-256 check instead on the same spending path.

## Approach
TON adds signature verifiers to the TON Virtual Machine (TVM) through a protocol upgrade. Validators enable each upgrade by raising the global version in the network configuration. Global version 4 added P-256 signature checks and secp256k1 key recovery next to the original Ed25519 checks. After an upgrade, any wallet contract can call the new verifier, but each wallet's code must choose to use it. Wallet V5 can turn off its signature path and rely on extension contracts instead. WalletTg runs shared code from a configuration parameter, so a validator vote can change the code for all WalletTg accounts at once. Wallet contracts can also implement their own verification rules without changing the TVM.

## Why This Level
TON meets the Level 2 rule. The TVM supports more than one signature scheme, a new built-in verifier needs a protocol upgrade that validators vote in, and users then opt in by deploying or moving to a wallet that uses it.

The strongest case for Level 1 is a custom wallet contract. Anyone can deploy a wallet that verifies a new scheme in TVM code without a vote. Two independent hash-based wallets do this, but they report fees about 47 to 100 times those of a Wallet V5 transfer. Their gas use comes close to the 1,000,000 gas limit for one transaction, and neither is audited. This cost is not practical for most users.

The strongest case for Level 3 is that both standard wallets check only Ed25519. No standard wallet offers P-256 today, so a typical user has one scheme until a new wallet contract ships.

## Evidence
> Wallet contracts use the Ed25519 signature scheme.

Source: [TON Docs: How TON wallets work](https://docs.ton.org/contracts/standard/wallets/how-it-works), accessed 2026-11-30.

> During TON’s development, we identified the need to incorporate additional cryptographic algorithms.

Source: [The Most Significant TVM Update So Far (archived)](https://web.archive.org/web/20250927082904/https://blog.ton.org/the-most-significant-tvm-update-so-far-extended-cryptography-arbitrary-precision-arithmetic-and-new-instructions), accessed 2026-11-30.

> Disabling it leaves extensions as the authorization path, which can help recover control after a signing key is lost or compromised.

Source: [TON Docs: Wallet V5](https://docs.ton.org/contracts/standard/wallets/v5), accessed 2026-11-30.

> Validators approve configuration changes through voting. An update changes the implementation used by every WalletTg account on that network.

Source: [TON Docs: WalletTg overview](https://docs.ton.org/contracts/standard/wallets/telegram/overview), accessed 2026-11-30.

## Sources
- [TON Docs: How TON wallets work](https://docs.ton.org/contracts/standard/wallets/how-it-works): Wallet contracts store a public key, check Ed25519 signatures, and hold no balance field because the balance is part of the account state.
- [The Most Significant TVM Update So Far (archived)](https://web.archive.org/web/20250927082904/https://blog.ton.org/the-most-significant-tvm-update-so-far-extended-cryptography-arbitrary-precision-arithmetic-and-new-instructions): The TON Foundation added secp256k1, secp256r1, and other primitives to TVM, partly for hardware wallets that lack Ed25519. The original blog URL now redirects to a Telegram channel.
- [GlobalVersions.md (pinned)](https://raw.githubusercontent.com/ton-blockchain/ton/99143587e6babb2e577eadea0fc741cb1b413fab/doc/GlobalVersions.md): Records that global version 4 added `P256_CHKSIGNS`, `P256_CHKSIGNU`, and `ECRECOVER`. Later versions add no new signature check instructions. Version 9 adds only a secp256k1 key tweak instruction.
- [TON Docs: TVM instructions](https://docs.ton.org/tvm/instructions): Describes the `CHKSIGNU`, `CHKSIGNS`, `P256_CHKSIGNU`, and `P256_CHKSIGNS` verifiers.
- [TON Docs: Wallet V5](https://docs.ton.org/contracts/standard/wallets/v5): Wallet V5 checks Ed25519 signatures, supports extensions, and lets an extension turn off signature authentication.
- [TON Docs: WalletTg overview](https://docs.ton.org/contracts/standard/wallets/telegram/overview): WalletTg runs shared code that validators can change by vote, rotates its signing key without changing the address, and recommends Wallet V5 as the default for new wallets.
- [TON Docs: WalletTg code and storage](https://docs.ton.org/contracts/standard/wallets/telegram/contract): Owners cannot pin or opt out of the shared code, and key rotation changes only storage, so the address stays the same.
- [WalletTg release rev00](https://github.com/ton-blockchain/tg-wallet-contract/releases/tag/rev00): Tags the shared wallet revision with an outbound notice on public key change.
- [TON Docs: Blockchain limits](https://docs.ton.org/foundations/limits): Sets `gas_limit` to 1,000,000 gas per transaction and `gas_credit` to 10,000 gas for checking external messages.
- [Tolk vs FunC gas benchmarks](https://raw.githubusercontent.com/ton-blockchain/tolk-bench/master/README.md): Measures a Wallet V5 external transfer at 4,939 gas in FunC and 3,405 gas in Tolk.
- [PQ TON Wallet README](https://raw.githubusercontent.com/roshnicdave/pq-ton-wallet/main/README.md): An independent draft SLH-DSA wallet uses 3,856-byte signatures and 370,972 gas live, estimates 945,804 gas from bytecode, and reports a testnet withdrawal fee of 0.030280328 against 0.000643146 for a matched Wallet V5 transfer. It is testnet only and unaudited.
- [TON XMSS Wallet README](https://raw.githubusercontent.com/egor-ml-research/ton-xmss-wallet/main/README.md): An independent XMSS-style wallet uses 540,000 to 660,000 gas per transfer, reports fees about 70 to 100 times a Wallet V5 transfer, and reports one mainnet transfer. It is experimental and unaudited.
- [TON media assets](https://ton.org/media/): Names Gram as the network token.

## Watch List
- [TON node releases](https://github.com/ton-blockchain/ton/releases): Look for a new global version that adds a signature verifier to TVM. Check the feed at `https://github.com/ton-blockchain/ton/releases.atom`.
- [GlobalVersions.md history](https://github.com/ton-blockchain/ton/commits/master/doc/GlobalVersions.md): Look for new `CHKSIGN`-style instructions and their mainnet enable dates.
- [TEPs pull requests](https://github.com/ton-blockchain/TEPs/pulls): Look for proposals on post-quantum wallets or new signature instructions.
- [WalletTg tags](https://github.com/ton-blockchain/tg-wallet-contract/tags): Look for a new revision that changes the signature scheme or adds a second verifier, since a vote applies it to all WalletTg accounts.
- [TON Docs: Wallets comparison](https://docs.ton.org/contracts/standard/wallets/comparison): Look for a standard wallet that uses P-256 or a post-quantum scheme.
- [TON Dev News channel](https://t.me/s/tondev_news): Look for announcements of TVM upgrades and configuration votes.
- [Independent TON Wallet Repositories](https://github.com/roshnicdave/pq-ton-wallet): Check the SLH-DSA project and the [XMSS project](https://github.com/egor-ml-research/ton-xmss-wallet) for audits, mainnet use, and lower gas costs.

## Open Questions
- The roadmap source `https://ton.org/en/roadmap` now redirects to the ton.org home page, which has no roadmap. No official TON roadmap page was available to confirm the absence of post-quantum work.
- The original TON blog post URL redirects to a Telegram channel, so the archived copy is the only available version.
- The SLH-DSA project's matched fees give a ratio of about 47 times a Wallet V5 transfer, and the XMSS project reports about 70 to 100 times. No fetched source states a ratio above 100 times. Confirm the baseline Wallet V5 fee at the next update.
- Hash-based wallets cannot verify a signature within the 10,000 gas credit for external messages, so they must accept a message before they verify it. The XMSS project reports that a forged message costs the wallet about 0.04 GRAM. Check whether a TVM verifier or relayer flow removes this cost.
- WalletTg code can change by validator vote for every WalletTg account. Decide whether a vote that switches WalletTg to a new scheme counts as a user opt-in under the Level 2 rule.
