# Aster Chain

## Rated Path

The rated path is user authorization to move funds held on Aster Chain. The public APIs describe signatures on balance movement requests. Trading agents and bridge validator signatures do not establish the user spend rule.

## Approach

The asset migration API accepts EVM and Solana wallet signatures. The direct chain transfer API documents EIP-712 signatures. The core chain code is not public, and the API does not show whether validators or a gateway check either signature.

## Why This Level

None applies. Level 2 needs positive evidence, and none is public. The API shows two schemes for asset migration, but it does not show that validators check either one for a native spend, or that the same rules and upgrade process could enable a third. No official plan names a new signer. The strongest case for Level 2 is the two wallet schemes. Re-rate if the native verification path becomes observable.

## Evidence
> EIP-712 for EVM addresses, Ed25519 for Solana addresses

Source: [Aster V3 Asset Migration API](https://raw.githubusercontent.com/asterdex/api-docs/master/V3%28Recommended%29/EN/aster-finance-futures-api-v3.md), accessed 2026-11-30.

> Each transfer requires a wallet signature

Source: [Aster Sub-Account Fund Management](https://docs.asterdex.com/trading/sub-accounts.md), accessed 2026-11-30.

> Core chain contracts and RPC infrastructure will not be open-sourced at the moment

Source: [Aster Chain Overview](https://docs.asterdex.com/aster-chain/overview), accessed 2026-11-30.

> EIP-712 signature, signed with the `user` account's wallet private key

Source: [Aster Chain Transfer and Withdrawal API](https://asterdex.github.io/aster-api-website/aster-chain/endpoints/), accessed 2026-11-30.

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
