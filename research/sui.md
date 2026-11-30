# Sui

## Rated Path
The rated path is native transaction authentication. Each transaction needs a signature for its sender and for its gas owner, and the signature flag selects the scheme. Address aliases let an address accept signatures from other addresses, so an owner can move authority to a key of a different scheme without moving assets.

## Approach
Sui supports several native schemes: Ed25519, ECDSA secp256k1, ECDSA secp256r1, multisig, zkLogin, and passkeys. A protocol upgrade adds a new scheme behind a feature flag, and each network turns the flag on in a chosen protocol version. ML-DSA-65 is added this way, both as a standalone signer and as a multisig member. Users opt in, and existing accounts can add a post-quantum alias and keep their address. Sui also plans SLH-DSA-SHA2-128s vaults in Move contracts, which need no protocol change. A seed-proof migration for exposed keys is researched but deferred.

## Why This Level
Sui meets the Level 2 rule. The protocol supports more than one native scheme, new schemes need a protocol upgrade, and users then opt in through new addresses, multisig, or address aliases.

The strongest case for a different level is Level 1. Any user can publish a Move contract that requires a custom signature check, such as an SLH-DSA vault. An independent project reports a substantial cost for one SLH-DSA check, but the measurement is not reproducible from its published test. The test uses a separate Ed25519 gas payer. This does not show a practical replacement for native transaction authentication.

## Evidence
> Sui supports pure Ed25519, ECDSA Secp256k1, ECDSA Secp256r1, and multisig for signed transactions.

Source: [Sui Docs: Signing and Sending Transactions](https://docs.sui.io/develop/transactions/transaction-auth/auth-overview), accessed 2026-11-30.

> An address's aliases are the addresses whose signatures Sui accepts on its behalf.

Source: [Sui Docs: Address Aliases](https://docs.sui.io/develop/transactions/transaction-auth/address-aliases), accessed 2026-11-30.

> Adding a signature scheme is a routine protocol-feature update, not a change to consensus or existing state, the same path zkLogin and passkeys followed.

Source: [Sui Foundation: Making Sui Quantum Ready](https://www.sui.io/blog/making-sui-quantum-ready), accessed 2026-11-30.

> ML-DSA-65 (FIPS 204) account signatures, standalone and as multisig members, are enabled on testnet in protocol version 143.

Source: [Sui release testnet-v1.85.1](https://github.com/MystenLabs/sui/releases/tag/testnet-v1.85.1), accessed 2026-11-30.

## Sources
- [Sui Docs: Signing and Sending Transactions](https://docs.sui.io/develop/transactions/transaction-auth/auth-overview): The native schemes and their signature flags.
- [Sui Docs: Address Aliases](https://docs.sui.io/develop/transactions/transaction-auth/address-aliases): How aliases replace the signers for an address, for both sender and gas owner.
- [Sui Foundation: Making Sui Quantum Ready](https://www.sui.io/blog/making-sui-quantum-ready): The two-scheme plan, opt-in rollout, alias migration, and that vaults need no core protocol change.
- [Mysten Labs: How We Chose Sui's Post-Quantum Signature Schemes](https://www.sui.io/blog/suis-post-quantum-signature-schemes): Why ML-DSA-65 is native and SLH-DSA lives in Move, and why the seed-proof migration is deferred.
- [Sui PR #28530](https://github.com/MystenLabs/sui/pull/28530): The change that sets the ML-DSA-65 flag per network and keeps mainnet off.
- [Sui release testnet-v1.85.1](https://github.com/MystenLabs/sui/releases/tag/testnet-v1.85.1): Release notes that list ML-DSA-65 for accounts and multisig and the protocol version that carries it.
- [Sui protocol config](https://raw.githubusercontent.com/MystenLabs/sui/51507a719b1dd412d3fdf4600331430e459a8d2d/crates/sui-protocol-config/src/lib.rs): The `mldsa65_auth` feature flag and the per-network rules that turn it on.
- [SuiWire: Sui Testnet Enables Quantum-Safe Account Signatures](https://suiwire.com/news/sui-testnet-quantum-safe-signatures-protocol-144): A secondary report of the testnet protocol versions from on-chain epoch data.
- [sui-pq: VERIFICATION.md](https://raw.githubusercontent.com/pq-cybarg/sui-pq/bf2b37ccdbc8c7645219ca8b5d275af41d6eee3f/VERIFICATION.md): An independent Move SLH-DSA-SHA2-128s verifier and its reported cost of about 1.57 SUI per check.
- [sui-pq: pq-unlock-testnet.ts](https://raw.githubusercontent.com/pq-cybarg/sui-pq/bf2b37ccdbc8c7645219ca8b5d275af41d6eee3f/scripts/pq-unlock-testnet.ts): The test script, which uses a classical Ed25519 wallet to pay gas and whose default package does not accept FIPS 205 signatures.
- [Sui Docs: Gas Fees](https://docs.sui.io/develop/transaction-payment/gas-in-sui): Computation buckets, the 5,000,000 unit cap, and the 50 SUI maximum gas budget.

## Watch List
- [Sui protocol config](https://github.com/MystenLabs/sui/blob/main/crates/sui-protocol-config/src/lib.rs): Look for a protocol version that sets `mldsa65_auth` for `Chain::Mainnet`. Search the file for `mldsa65_auth`.
- [Sui releases feed](https://github.com/MystenLabs/sui/releases.atom): Look for a `mainnet-v` release whose notes enable ML-DSA-65 accounts or ship an SLH-DSA vault.
- [Sui mainnet GraphQL](https://graphql.mainnet.sui.io/graphql): Query `epoch { protocolConfigs { protocolVersion featureFlag(key:"mldsa65_auth") { value } } }` and look for the value to become true.
- [Sui Docs: Signing and Sending Transactions](https://docs.sui.io/develop/transactions/transaction-auth/auth-overview): Look for ML-DSA-65 in the table of signature flags.
- [Sui Improvement Proposals](https://github.com/sui-foundation/sips): Look for a SIP that specifies ML-DSA-65 accounts, SLH-DSA vaults, or seed-proof migration.
- [fastcrypto-pq](https://github.com/MystenLabs/fastcrypto/tree/main/fastcrypto-pq): Look for SLH-DSA verification code and audits that a Move vault would use.
- [Sui blog](https://www.sui.io/blog): Look for vault launch posts, audit results, and changes to the rollout plan.

## Open Questions
- No public SLH-DSA vault package, audit report, or launch notice from Sui was found. Confirm the vault release and its cost when it ships.
- The 1.57 SUI cost comes from an independent project, not from Sui. The project does not say clearly which network produced the figure, and its default testnet package does not accept FIPS 205 signatures. Treat the figure as unverified until a reproducible measurement exists.
- The Sui documentation does not yet list an ML-DSA-65 signature flag. Confirm the flag value and the public key format when the docs update.
- The seed-proof migration for already exposed Ed25519 keys is deferred. Existing accounts depend on adding a post-quantum alias with their current key, so dormant accounts have no path yet.
