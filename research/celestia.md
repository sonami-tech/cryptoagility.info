# Celestia

## Rated Path
The rated path is a base-layer transaction that spends TIA. The specification documents secp256k1 for user accounts and Ed25519 for validators. The node also registers and accepts P-256 in its ordinary user transaction checks.

## Approach
The node decodes a registered account key type and verifies the signature for that type. A new native key type requires a network upgrade. The separate ZK account sketch describes a new account type that spends funds against a user-defined proof.

## Why This Level
Level 2 fits the node design: it accepts secp256k1 and P-256, and users cannot add another key type on their own. The strongest case against Level 2 is that the account specification does not list P-256 and a mainnet spend with that key type is not confirmed. User-defined proof-based spending could support Level 1 if it becomes permissionless and practical.

## Evidence
> The Secp256k1 key type is used by accounts that submit transactions to be included in Celestia.

Source: [Public-Key Cryptography Specification](https://raw.githubusercontent.com/celestiaorg/celestia-app/v11.0.0/specs/src/public_key_cryptography.md), accessed 2026-11-30.

> case *secp256r1.PubKey:

Source: [Celestia SDK Signature Checks](https://raw.githubusercontent.com/celestiaorg/cosmos-sdk/v0.52.12/x/auth/ante/sigverify.go), accessed 2026-11-30.

> The program is entirely determined by the user, and does not require specific enshrinement in the Celestia state machine.

Source: [ZK Accounts Protocol Sketch](https://raw.githubusercontent.com/celestiaorg/CIPs/main/cips/wgs/zk/overview.md), accessed 2026-11-30.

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

## Watch List
- [Celestia App Releases](https://github.com/celestiaorg/celestia-app/releases): Check release notes for new account types and SDK changes.
- [Celestia Improvement Proposals](https://github.com/celestiaorg/CIPs): Check new proposals for account signing and programmable spending.
- [ZK Accounts Working Group](https://github.com/celestiaorg/CIPs/tree/main/cips/wgs/zk): Check for a user account specification and proof costs.
- [Celestia Forum Research](https://forum.celestia.org/c/research/5): Check new topics for signing proposals and mainnet evidence.

## Open Questions
- Is there a confirmed P-256 transfer on mainnet, and which wallets can sign it?
- Progress discrepancy: The community roadmap lists ZK accounts, and the working group describes user-defined spending. Will the design cover general TIA spending beyond rollup bridges, and what would a proof-based spend cost?
