# Celestia

## Rated Path
The rated path is a standard bank transfer that spends TIA. The node binds the public key to the signer address. The first signer is also the default fee payer. Validator signing does not count.

## Approach
Celestia’s mainnet node uses the SDK’s typed public-key field. The codec registers P-256, the SDK binds that key to a type-specific address, and its normal transaction checks meter and verify the signature. A network upgrade can register a new key type and set its verification charge. CIP-10 provides the standing upgrade process.

## Why This Level
Level 2 fits because a new key type reuses the standard transaction rule that the account’s registered key signs the spend and its balance pays the fee. The mainnet client’s P-256 code shows that the same key can do both, without a secp256k1 signer or fallback. The strongest case for Level 3 is that the prose specification names only secp256k1 and no P-256 mainnet spend is confirmed. The released client code is positive evidence without a live transaction receipt.

## Evidence
> The Secp256k1 key type is used by accounts that submit transactions to be included in Celestia.

Source: [Public-Key Cryptography Specification](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/specs/src/public_key_cryptography.md), accessed 2026-11-30.

> case *secp256r1.PubKey:

Source: [Celestia SDK Signature Checks](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/x/auth/ante/sigverify.go), accessed 2026-11-30.

> The program is entirely determined by the user, and does not require specific enshrinement in the Celestia state machine.

Source: [ZK Accounts Protocol Sketch](https://raw.githubusercontent.com/celestiaorg/CIPs/main/cips/wgs/zk/overview.md), accessed 2026-11-30.

> secp256r1.RegisterInterfaces(registry)

Source: [SDK Crypto Codec](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/crypto/codec/proto.go), accessed 2026-11-30.

> // use first signer as default if no payer specified

Source: [SDK Transaction Builder](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/x/auth/tx/builder.go), accessed 2026-11-30.

> Following major upgrades will use an in-protocol signalling mechanism.

Source: [CIP-10: Coordinated Network Upgrades](https://github.com/celestiaorg/CIPs/blob/main/cips/cip-010.md), accessed 2026-11-30.

## Sources
- [Mainnet Launch](https://blog.celestia.org/celestia-mainnet-is-live/): Identifies the base chain and native TIA.
- [Mainnet Beta Guide](https://docs.celestia.org/operate/networks/mainnet-beta/): Identifies the software for mainnet.
- [Public-Key Cryptography Specification](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/specs/src/public_key_cryptography.md): Distinguishes user and validator keys.
- [Application Setup](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/app/app.go): Selects the default SDK signature gas check.
- [Transaction Handler](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/app/ante/ante.go): Connects the SDK signature checks to transaction admission.
- [Transaction Decoder](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/app/encoding/encoding.go): Registers standard SDK types.
- [Application Dependencies](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/go.mod): Pins the Celestia SDK fork.
- [SDK Standard Codec](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/std/codec.go): Registers the crypto codec for standard transactions.
- [SDK Crypto Codec](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/crypto/codec/proto.go): Registers P-256 public keys.
- [SDK Signature Checks](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/x/auth/ante/sigverify.go): Accepts P-256 and rejects Ed25519 for user transactions.
- [SNARK Accounts Design](https://forum.celestia.org/t/celestia-snark-accounts-design-spec/1639): Describes proof-based rollup withdrawals.
- [ZK Accounts Protocol Sketch](https://raw.githubusercontent.com/celestiaorg/CIPs/main/cips/wgs/zk/overview.md): Describes user-defined spending conditions.
- [Celestia Technical Roadmap](https://blog.celestia.org/roadmap/): Covers rollup interoperability and links to the ZK working group.
- [Celestia Community Roadmap Glossary](https://forum.celestia.org/t/celestia-community-roadmap/1806): Lists ZK accounts and sending funds to user-defined programs.
- [SDK P-256 Public Key](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/crypto/keys/secp256r1/pubkey.go): Binds the P-256 account address to the key type and defines its verifier.
- [SDK Transaction Builder](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/x/auth/tx/builder.go): Shows that the first signer pays when no other payer is set.
- [CIP-10: Coordinated Network Upgrades](https://github.com/celestiaorg/CIPs/blob/main/cips/cip-010.md): Defines the standing activation process for new software versions.
- Launch Key Check (December 5, 2026): celestia-app v1.0.0 at genesis on October 31, 2023, already registered P-256, so it is a launch scheme. The default signature check rejects Ed25519. No finished addition exists.

## Watch List
- [Celestia App Releases](https://github.com/celestiaorg/celestia-app/releases): Check release notes for new account types and SDK changes.
- [Celestia Improvement Proposals](https://github.com/celestiaorg/CIPs): Check new proposals for account signing and programmable spending.
- [ZK Accounts Working Group](https://github.com/celestiaorg/CIPs/tree/main/cips/wgs/zk): Check for a user account specification and proof costs.
- [Celestia Forum Research](https://forum.celestia.org/c/research/5): Check new topics for signing proposals and mainnet evidence.

## Open Questions
- Is there a confirmed P-256 transfer on mainnet, and which wallets can sign it?
- Progress discrepancy: The community roadmap lists ZK accounts, and the working group describes user-defined spending. Will the design cover general TIA spending beyond rollup bridges, and what would a proof-based spend cost?
