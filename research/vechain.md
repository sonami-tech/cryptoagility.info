# VeChain

## Rated Path

The rated path is an ordinary VeChainThor account spending VET. Thor recovers the transaction origin from a secp256k1 ECDSA signature. If the transaction uses a fee delegator signature, Thor recovers that signer the same way.

## Approach

Interstellar added a built-in P-256 check for contracts. Smart contract wallets can use it for their own authorization rules. It does not change how Thor validates the native transaction origin or fee delegator.

## Why This Level

None fits. The first rule a new native scheme would have to change is how Thor derives the origin from the signature, and the sources show no official work or discussion about changing it for another scheme. The strongest case for Level 2 is the P-256 check in VIP-255, but that check is for contracts. The planned work on Ethereum transaction compatibility does not specify a new signer.

## Evidence

> vechain sdk uses Secp256k1 to handle public key cryptography.

Source: [VeChain SDK Cryptography](https://docs.vechain.org/developer-resources/sdks-and-providers/sdk/cryptography), accessed 2026-11-30.

> Ethereum transaction equivalence is not part of this upgrade and is deferred to a future network upgrade, to be specified in its own VIP.

Source: [VIP-255](https://raw.githubusercontent.com/vechain/VIPs/master/vips/VIP-255.md), accessed 2026-11-30.

> pub, err := crypto.SigToPub(t.SigningHash().Bytes(), t.body.signature()[:65])

Source: [Thor v2.5.0 Transaction Code](https://raw.githubusercontent.com/vechain/thor/v2.5.0/tx/transaction.go), accessed 2026-11-30.

## Sources

- [VeChainThor Mainnet](https://docs.vechain.org/core-concepts/networks/mainnet): The guide identifies the main network and its settings.
- [VeChain SDK Cryptography](https://docs.vechain.org/developer-resources/sdks-and-providers/sdk/cryptography): The SDK guide identifies secp256k1 signing.
- [Thor v2.5.0 Transaction Code](https://raw.githubusercontent.com/vechain/thor/v2.5.0/tx/transaction.go): The code shows how nodes recover the origin and optional fee payer.
- [VIP-255](https://github.com/vechain/VIPs/blob/master/vips/VIP-255.md): The proposal specifies Interstellar's contract operations and P-256 gas charge. The [raw text](https://raw.githubusercontent.com/vechain/VIPs/master/vips/VIP-255.md) is also available.
- [Thor v2.5.0 Release](https://github.com/vechain/thor/releases/tag/v2.5.0): The release specifies the Interstellar mainnet activation block.
- [VeChain Account Abstraction Guide](https://docs.vechain.org/developer-resources/account-abstraction): The guide describes contract wallet support.
- [VeChain Roadmap](https://vechain.org/vechain-roadmap-2026-agentic-foundations-for-tomorrow-beyond): The roadmap describes wallet and EVM compatibility work.
- [Daimo P-256 Verifier](https://github.com/daimo-eth/p256-verifier): Daimo measures the cost of P-256 verification in Solidity.

## Watch List

- [VeChain Improvement Proposals](https://github.com/vechain/VIPs/tree/master/vips): Look for the transaction equivalence proposal and check whether it changes the origin signature rule.
- [Thor Releases](https://github.com/vechain/thor/releases): Check for fork blocks tied to native transaction validation changes.
- [VeChain Account Abstraction Guide](https://docs.vechain.org/developer-resources/account-abstraction): Check whether new wallet designs run their checks in contracts or in native validation.

## Open Questions

- Will the transaction equivalence upgrade change which signatures can authorize an ordinary VeChainThor transaction?
