# Aster Chain

## Rated Path
The rated path is wallet authorization to move balances held on Aster Chain. The API documents secp256k1 ECDSA for EVM wallets and Ed25519 for Solana wallets. Restricted trading agents and validator signatures on the bridge are separate.

## Approach
Aster exposes fixed signing choices for wallet-authorized balance moves. Adding another choice would require Aster to update the rules that verify these requests. The public API does not show whether validators or an API gateway run the user signature check.

## Why This Level
Level 2 fits if the two wallet schemes are verified by the chain for fund movement. Users opt into one of the supported wallet types rather than add a verifier of their own. The strongest case against Level 2 is that the API proves only that Aster accepts both signatures at the service boundary, not that both are part of consensus.

## Evidence
> EIP-712 for EVM addresses, Ed25519 for Solana addresses

Source: [Aster V3 Asset Migration API](https://raw.githubusercontent.com/asterdex/api-docs/master/V3%28Recommended%29/EN/aster-finance-futures-api-v3.md), accessed 2026-11-30.

> Each transfer requires a wallet signature

Source: [Aster Sub-Account Fund Management](https://docs.asterdex.com/trading/sub-accounts.md), accessed 2026-11-30.

> Core chain contracts and RPC infrastructure will not be open-sourced at the moment

Source: [Aster Chain Overview](https://docs.asterdex.com/aster-chain/overview), accessed 2026-11-30.

## Sources
- [Aster Chain Launch](https://x.com/Aster_DEX/status/2033894753520275508): Announces Aster Chain trading and settlement.
- [Aster Chain Overview](https://docs.asterdex.com/aster-chain/overview): Explains balances, bridge signatures, and restricted agent permissions.
- [Aster V3 Trading API](https://raw.githubusercontent.com/asterdex/api-docs/master/V3(Recommended)/EN/aster-finance-futures-api-v3.md): Specifies both user signatures for asset migration and internal transfers.
- [Aster Sub-Accounts](https://docs.asterdex.com/trading/sub-accounts): Documents wallet authorization and master-account withdrawal rules.
- [Aster Chain Transfer and Withdrawal API](https://asterdex.github.io/aster-api-website/aster-chain/endpoints/): Lists EIP-712 for direct transfers and documents separate withdrawal requests by destination chain.
- [Aster Chain RPC](https://raw.githubusercontent.com/asterdex/api-docs/master/RPC/aster-chain-rpc.md): Documents public queries but does not specify native user signature verification.
- [Aster Roadmap](https://docs.asterdex.com/overview/roadmap): Lists chain and product changes.

## Watch List
- [Aster V3 API File History](https://github.com/asterdex/api-docs/commits/master/V3%28Recommended%29/EN/aster-finance-futures-api-v3.md): Check for new wallet schemes or a native transaction format.
- [Aster Chain RPC Documentation](https://github.com/asterdex/api-docs/tree/master/RPC): Check for signed transaction submission and verification rules.
- [Aster Chain Overview](https://docs.asterdex.com/aster-chain/overview.md): Compare changes to validation and source disclosure.
- [Aster Roadmap](https://docs.asterdex.com/overview/roadmap.md): Check for new authentication schemes and a chain upgrade process.

## Open Questions
- Do Aster Chain validators verify both wallet signature types, or does a gateway authorize requests before they reach the chain?
- Which source-account signature does each external withdrawal endpoint verify?
