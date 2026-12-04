# Excluded Assets

Past decisions on assets outside the site's chain coverage. The ranking and cutoff are in `src/data/ecosystems.ts`. Recheck entries when a project opens a chain to the public. The rules are in `precedents.md`.

## Coverage Checks

- [Telcoin](https://www.prnewswire.com/news-releases/telcoin-network-mainnet-is-live-the-telecom-industrys-trust-layer-for-money-and-ai-302955999.html) and [Vision](https://blog.vision.now/visionchain-phase1-eng/) opened restricted mainnets. Recheck when the public can spend on them.
- [SOON's svmBNB](https://x.com/soon_svm/status/2122953662553031089) and [Onyx Layer 3](https://blog.onyx.org/deprecating-the-onyx-layer-3-to-focus-on-layer-1-2e7594b51d98) announced shutdowns. The projects' other live mainnets are covered.
- [ENS](https://ens.domains/blog/post/ens-staying-on-ethereum) stopped development of Namechain. ENS stays on Ethereum.
- [Floki's Valhalla](https://valhalla.game/faq) uses opBNB. The game does not run its own chain.

## Asset Notes

| Asset | Ticker | Reason | Source |
|---|---|---|---|
| Aave | AAVE | AAVE is a governance token, and the related Lens Chain uses GHO for gas instead. | [Source](https://lens.xyz/docs/chain/resources/network-information) |
| Aero | AERO | AERO is the token of a trading app that runs on existing chains such as Base, not on its own chain. | [Source](https://aero.xyz/articles/aero-launches-today/) |
| Chainlink | LINK | LINK pays for oracle services on other chains, and Chainlink does not run a chain that holds user funds. | [Source](https://chain.link/faqs) |
| Dai | DAI | DAI is a stablecoin on Ethereum and other chains, and Sky deferred its planned NewChain. | [Source](https://forum.skyeco.com/t/atlas-v2-upgrade-poll-request/25010) |
| Ethena | ENA | Ethena's planned Converge chain has not launched on mainnet. | [Source](https://unchainedcrypto.com/terminal-finance-cancels-launch-after-converge-mainnet-stalls/) |
| Ethena USDe | USDe | The Ethereal appchain that used USDe for gas is retired, and Ethena's planned Converge mainnet has not launched. | [Source](https://ethbeat.org/scaling/projects/ethereal) |
| ether.fi | ETHFI | ETHFI is a governance token, and the ether.fi Cash product runs on OP Mainnet, not an ether.fi chain. | [Source](https://etherfi.gitbook.io/etherfi/developers/contracts-and-integrations/deployed-contracts) |
| EURC | EURC | Circle's live Arc chain supports EURC but uses USDC to pay transaction fees. | [Source](https://www.circle.com/pressroom/circle-launches-arc-mainnet-an-economic-operating-system-for-the-internet) |
| Falcon Finance | FF | FF is a protocol token on Ethereum and BNB Smart Chain, not the native token of its own chain. | [Source](https://docs.falcon.finance/resources/smart-contracts) |
| First Digital USD | FDUSD | FDUSD is a stablecoin issued on existing chains, not on a chain of its own. | [Source](https://defillama.com/stablecoin/first-digital-usd) |
| Global Dollar | USDG | Paxos issues USDG as a stablecoin on existing chains, not on a chain of its own. | [Source](https://www.paxos.com/newsroom/paxos-introduces-global-dollar-usdg) |
| Horizen | ZEN | Horizen retired its Layer 3 on November 5, 2026. ZEN is an ERC-20 token on Base, which has its own rating. | [Layer 3 Shutdown](https://blog.horizen.io/changes-for-horizen), [ZEN Migration](https://docs.horizen.io/migration/overview) |
| Jupiter | JUP | Jupiter's GUM Network launched as an invite-only beta. Recheck when ordinary users can sign and spend on the live network. | [Source](https://docs.gum.ag/fees) |
| JUST | JST | JST is a governance token on TRON, where TRX is the native gas token. | [Source](https://docs.justlend.org/governance/tokenomics/) |
| Morpho | MORPHO | MORPHO is a lending protocol's governance token on existing chains such as Ethereum and Base. | [Source](https://docs.morpho.org/learn/governance/morpho-token/) |
| Nexo | NEXO | NEXO is a token on Ethereum, and the Nexo platform does not run its own blockchain. | [Source](https://nexo.com/blog/what-is-nexo-token) |
| Ondo | ONDO | Ondo replaced its planned chain with Ondo Network, which settles on existing chains. | [Source](https://ondo.finance/blog/introducing-the-ondo-network) |
| Pancake | CAKE | CAKE is the token of a trading app that runs on existing chains, not on a chain of its own. | [Source](https://blog.pancake.xyz/articles/pancake) |
| PAX Gold | PAXG | PAXG is a gold-backed token on existing chains such as Ethereum, Base, and Solana. | [Source](https://docs.paxos.com/guides/stablecoin/paxg/mainnet.md) |
| PayPal USD | PYUSD | Paxos issues PYUSD on existing chains such as Ethereum and Solana, not on its own chain. | [Source](https://support.paxos.com/articles/6198696469-paypal-usd-pyusd) |
| Pepe | PEPE | PEPE is a meme token on Ethereum and has no chain of its own. | [Source](https://www.pepe.vip/) |
| Pieverse | PIEVERSE | PIEVERSE is a token on Ethereum and BNB Smart Chain with no chain of its own. | [Source](https://etherscan.io/token/0x0e63b9c287e32a05e6b9ab8ee8df88a2760225a9) |
| Pudgy Penguins | PENGU | PENGU is a Solana token, and the related Abstract chain uses ETH for gas. | [Source](https://docs.abs.xyz/connect-to-abstract) |
| Pump.fun | PUMP | PUMP is a token on Solana, and Pump.fun does not run a chain of its own. | [Source](https://pump.fun/pump-token) |
| Pyth Network | PYTH | PYTH is a Solana token, and Pythnet was an oracle chain that did not hold user funds and has shut down. | [Source](https://docs.pyth.network/pro/how-lazer-works.mdx) |
| Raydium | RAY | RAY is the token of a Solana exchange, not the gas token of its own chain. | [Source](https://docs.raydium.io/ray) |
| Render | RENDER | RENDER is a token on Solana, and Render does not run its own blockchain. | [Source](https://know.rendernetwork.com/general-render-network/rndr-to-render-what-you-need-to-know/render-network-upgrade-portal-faq) |
| Ripple USD | RLUSD | RLUSD is an issued token, and the related XRP Ledger uses XRP for fees. | [Source](https://docs.ripple.com/products/stablecoin/developer-resources/rlusd-on-the-xrpl) |
| Sky | SKY | SKY is a governance token on Ethereum, and Sky deferred its planned NewChain. | [Source](https://forum.skyeco.com/t/atlas-v2-upgrade-poll-request/25010) |
| Sun [New] | SUN | SUN is the token of a trading app on TRON, which uses TRX as its native gas token. | [Source](https://docs.sun.io/get-started/overview/) |
| Tether Gold | XAUt | XAUt is a gold-backed token on Ethereum and BNB Smart Chain, not a chain's gas token. | [Source](https://tether.to/en/supported-protocols/) |
| Tether USDt | USDT | Tether has no chain of its own. The separate Stable chain uses USDT0 for gas. | [Source](https://forklog.com/en/tether-ceo-ardoino-denies-plans-for-proprietary-blockchain/) |
| TrueUSD | TUSD | TUSD is a stablecoin on Ethereum, TRON, and other existing chains. | [Source](https://tusd.io) |
| United Stables | U | U is a stablecoin on existing chains such as BNB Chain and Ethereum, not on a chain of its own. | [Source](https://u.tech) |
| UNUS SED LEO | LEO | LEO is a Bitfinex utility token on Ethereum and Vaulta with no chain of its own. | [Source](https://support.bitfinex.com/hc/en-us/articles/360023617554-Unus-Sed-LEO-Token-Conversion) |
| USDC | USDC | USDC is a stablecoin on many chains. Its issuer's own chain, Arc, is rated under the ticker USDC. | [Source](https://www.circle.com/pressroom/circle-launches-arc-mainnet-an-economic-operating-system-for-the-internet) |
| USDD | USDD | USDD is a stablecoin on TRON and other chains, and TRON's native token is TRX. | [Source](https://docs.usdd.io/introduction/core-features) |
| Venice Token | VVV | VVV is a token on Base and Solana, not the native token of a Venice blockchain. | [Source](https://docs.venice.ai/overview/vvv-diem) |
| World Liberty Financial | WLFI | WLFI is a governance token on existing chains, including Ethereum, BNB Smart Chain, and Solana. | [Source](https://docs.worldlibertyfinancial.com/wlfi-token/contract-addresses.md) |
| World Liberty Financial USD | USD1 | USD1 is a stablecoin on existing chains, and World Liberty Financial says it will not launch its own chain. | [Source](https://www.theblock.co/news/ecosystems/2025-09-22-world-liberty-financial-debit-card-very-soon-371766) |
| 币安人生 | 币安人生 | This is a meme token on BNB Smart Chain and has no chain of its own. | [Source](https://coinmarketcap.com/currencies/bianrensheng/) |
