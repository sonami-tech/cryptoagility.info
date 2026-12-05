# TON

## Rated Path

The rated path is a wallet contract spending the chain’s native coin. Wallet code authorizes the transfer from the account’s protocol balance. A wallet can use P-256 as its sole owner check and pay for an accepted external message from that balance, with no Ed25519 sender or fee payer.

## Approach

The TON Virtual Machine (TVM) provides built-in signature checks. Global version 4 enabled P-256 and secp256k1 public key recovery alongside Ed25519. A wallet can keep the same external message, replay checks, and transfer flow while changing its verifier and key encoding. Validators enable new TVM instructions through votes on the network version in configuration parameter 8.

## Why This Level

Level 2 applies. The reused rule is that the wallet checks the external request, accepts it, and pays from its own balance. Version 4 added a P-256 check with a 3,500 gas verifier charge, within the 10,000 gas credit for checking external messages. The published VM instructions and external message rules allow a P-256-only wallet without a new account or fee rule. Standard wallets still use Ed25519, but users need not use a standard wallet. A TVM wallet can use custom verifier code. The reported hash-based wallets exceed the 10,000 gas credit for checking external messages before acceptance. The SLH-DSA testnet withdrawal paid about 0.0303 GRAM, about 47 times the matched Wallet V5 fee. Safe verification before fees are charged and timely inclusion under heavy demand remain open.

## Evidence
> Wallet contracts use the Ed25519 signature scheme.

Source: [TON Docs: How TON wallets work](https://docs.ton.org/contracts/standard/wallets/how-it-works), accessed 2026-11-30.

> During TON’s development, we identified the need to incorporate additional cryptographic algorithms.

Source: [The Most Significant TVM Update So Far (archived)](https://web.archive.org/web/20250927082904/https://blog.ton.org/the-most-significant-tvm-update-so-far-extended-cryptography-arbitrary-precision-arithmetic-and-new-instructions), accessed 2026-11-30.

> Disabling it leaves extensions as the authorization path, which can help recover control after a signing key is lost or compromised.

Source: [TON Docs: Wallet V5](https://docs.ton.org/contracts/standard/wallets/v5), accessed 2026-11-30.

> Validators approve configuration changes through voting. An update changes the implementation used by every WalletTg account on that network.

Source: [TON Docs: WalletTg overview](https://docs.ton.org/contracts/standard/wallets/telegram/overview), accessed 2026-11-30.

> Thus, when updating the network, validators will vote to change parameter 8.

Source: [TON Network Configuration](https://docs.ton.org/foundations/config#param-8-network-version), accessed 2026-11-30.

> Incoming external messages are sent to the contract from outside the blockchain, so the sender can't pay for them, and these messages must be paid by the contract that receives them.

Source: [TON External Messages](https://docs.ton.org/foundations/messages/external-in#accepting-message), accessed 2026-11-30.

> `p256_chksgn_gas_price = 3500,`

Source: [TON VM Gas Schedule](https://github.com/ton-blockchain/ton/blob/99143587e6babb2e577eadea0fc741cb1b413fab/crypto/vm/vm.h#L138), accessed 2026-11-30.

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
- [TON Network Configuration](https://docs.ton.org/foundations/config#param-8-network-version): Documents the standing validator vote on the network version.
- [TON External Messages](https://docs.ton.org/foundations/messages/external-in#accepting-message): Explains the gas credit and why the receiving wallet pays fees for an accepted request.
- [TON VM Gas Schedule](https://github.com/ton-blockchain/ton/blob/99143587e6babb2e577eadea0fc741cb1b413fab/crypto/vm/vm.h#L138): Sets the P-256 verifier charge.
- [Global Versions](https://raw.githubusercontent.com/ton-blockchain/ton/master/doc/GlobalVersions.md): Version 4 enabled `P256_CHKSIGNS` and `P256_CHKSIGNU` on mainnet on December 20, 2023. A wallet can use this built-in check as its only spend rule. No confirmed transfer uses it, so it rates In Development.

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
- Is there a public mainnet transfer from a P-256-only wallet with no Ed25519 fallback?
- Which wallet and transaction made the XMSS project's reported mainnet transfer? Its contract has no Ed25519 path, no code change path, and a relayer path that still needs the XMSS signature. A confirmed self-paid transfer would show the XMSS wallet is live. It checks signatures in its own code, so it gives no Progress credit at Level 2.
- The official `highload-wallet-secp256k1` contract checks only `ECRECOVER`. Look up mainnet accounts with its code hash and find a self-paid TON transfer. The XMSS wallet checks signatures in its own code and would not count at Level 2.
- Is there a mainnet TON transfer from a wallet whose only spend rule is the built-in P-256 check? Until one is found, the check rates In Development.
