# Sui

## Rated Path

The rated path is a native SUI transfer from a single-key address that also owns the gas coin. One signature from that address authorizes both roles. A sponsored transfer uses the same rule with a separate gas owner.

## Approach

Sui verifies each signature against a required signer address. The address is derived from the scheme flag and public key. The ML-DSA-65 implementation adds a new flag and verifier to this path. Sui uses its normal protocol version process to enable the verifier per network. Address aliases are a separate way to change who can sign for an existing address.

## Why This Level

Level 2 applies. ML-DSA-65 reuses the rule that matches the sender and gas owner to their signature on the same transaction. The implementation tests a SUI transfer with one ML-DSA-65 signature and gas owned by the same address. The address binds that key and its scheme, so no Ed25519 signer is needed or accepted for that address without an alias. The testnet release activates the verifier through the same protocol version process used for other schemes. The published Move vault test script uses a separate Ed25519 key to sign and pay gas. The script does not establish a completed vault withdrawal or a Level 1 spend path.

## Evidence

> Sui supports pure Ed25519, ECDSA Secp256k1, ECDSA Secp256r1, and multisig for signed transactions.

Source: [Sui Docs: Signing and Sending Transactions](https://docs.sui.io/develop/transactions/transaction-auth/auth-overview), accessed 2026-11-30.

> An address's aliases are the addresses whose signatures Sui accepts on its behalf.

Source: [Sui Docs: Address Aliases](https://docs.sui.io/develop/transactions/transaction-auth/address-aliases), accessed 2026-11-30.

> Adding a signature scheme is a routine protocol-feature update, not a change to consensus or existing state, the same path zkLogin and passkeys followed.

Source: [Sui Foundation: Making Sui Quantum Ready](https://www.sui.io/blog/making-sui-quantum-ready), accessed 2026-11-30.

> ML-DSA-65 (FIPS 204) account signatures, standalone and as multisig members, are enabled on testnet in protocol version 143.

Source: [Sui release testnet-v1.85.1](https://github.com/MystenLabs/sui/releases/tag/testnet-v1.85.1), accessed 2026-11-30.

> Fund the keypair's address and build an unsigned transfer from it.

Source: [Sui ML-DSA-65 Transfer Tests](https://github.com/MystenLabs/sui/blob/b368eb8574c79e4984453907561a4892838cbea5/crates/sui-e2e-tests/tests/mldsa_tests.rs), accessed 2026-11-30.

> hasher.update([T::SIGNATURE_SCHEME.flag()]);

Source: [Sui Address Derivation](https://github.com/MystenLabs/sui/blob/b368eb8574c79e4984453907561a4892838cbea5/crates/sui-types/src/base_types.rs#L968-L975), accessed 2026-11-30.

## Sources

- [Sui ML-DSA-65 Transfer Tests](https://github.com/MystenLabs/sui/blob/b368eb8574c79e4984453907561a4892838cbea5/crates/sui-e2e-tests/tests/mldsa_tests.rs): Builds a normal transfer from an ML-DSA-65 address with its own gas and one signature.
- [Sui Address Derivation](https://github.com/MystenLabs/sui/blob/b368eb8574c79e4984453907561a4892838cbea5/crates/sui-types/src/base_types.rs#L968-L975): Shows that single-key addresses bind the scheme flag and the public key.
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
- Check when the signing guide documents the ML-DSA-65 flag and public key format already implemented in the client.
- The seed-proof migration for already exposed Ed25519 keys is deferred. Existing accounts depend on adding a post-quantum alias with their current key, so dormant accounts have no path yet.
- zkLogin spends carry an ephemeral launch-scheme signature, so they fail the live test. Passkeys re-encode P-256, a launch scheme. Re-test when protocol 145 enables ML-DSA-65 on mainnet.
