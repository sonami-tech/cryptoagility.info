# ASI Alliance (Fetch.ai)

## Rated Path
The rated path is a native FET transfer on Fetchhub. Its transaction code accepts secp256k1, P-256, and Ed25519. Wallet support and validator keys are separate. ASI:Chain is a separate network design.

## Approach
Fetchhub uses its Cosmos SDK fork to select and verify each supported key type. A new native type needs a node upgrade. CosmWasm contracts can check custom signatures for funds they hold, but that does not change the rules for ordinary accounts.

## Why This Level
Level 2 fits because the node design accepts more than one user scheme while new schemes require an upgrade. The strongest case for Level 1 is a contract that holds and spends FET under a user-defined check. Loading an uncached contract alone costs 60,000 SDK gas under the documented default, compared with 1,000 for the native secp256k1 signature check. Neither figure is the cost of a full payment.

## Evidence
> The chain identifier for our production network is **fetchhub-4**.

Source: [Active Networks](https://network.fetch.ai/docs/guides/ledger/references/active-networks), accessed 2026-11-30.

> case *ed25519.PubKey:

Source: [Fetch SDK Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go), accessed 2026-11-30.

> case *secp256r1.PubKey:

Source: [Fetch SDK Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go), accessed 2026-11-30.

## Sources
- [Active Networks](https://network.fetch.ai/docs/guides/ledger/references/active-networks): Identifies the production chain and native denomination.
- [Fetchhub SDK Upgrade Guide](https://raw.githubusercontent.com/fetchai/genesis-fetchhub/main/fetchhub-4/9-software-upgrade-v0.15.0.md): Links the SDK fork and mainnet activation plan.
- [Fetchhub Maintenance Upgrade](https://raw.githubusercontent.com/fetchai/genesis-fetchhub/main/fetchhub-4/10-software-upgrade-v0.15.1.md): Explains the binary-only Wasm upgrade.
- [Fetch SDK Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go): Lists key types accepted in normal transactions.
- [Fetch Node Application](https://raw.githubusercontent.com/fetchai/fetchd/v0.15.1/app/app.go): Selects the default SDK signature verifier.
- [Fetch Node Dependencies](https://raw.githubusercontent.com/fetchai/fetchd/v0.15.1/go.mod): Pins the SDK and wasmd forks.
- [Smart Contracts Guide](https://network.fetch.ai/docs/guides/cosmpy/smart-contracts): Documents contract deployment and calls.
- [Upstream CosmWasm Gas Schedule](https://github.com/CosmWasm/wasmd/blob/v0.61.11/x/wasm/types/gas_register.go): Defines the contract setup charge.
- [Fetch CosmWasm Gas Schedule](https://raw.githubusercontent.com/fetchai/priv_wasmd_sec/v0.61.15-rc.3/x/wasm/types/gas_register.go): Matches the upstream default in the pinned fork.
- [Mainnet Auth Parameters](https://rest-fetchhub.fetch.ai/cosmos/auth/v1beta1/params): Gives the built-in signature charges.
- [ASI:Chain](https://superintelligence.io/products/asi-chain/): Describes the separate Alliance network.

## Watch List
- [Fetch Node Releases](https://github.com/fetchai/fetchd/releases): Check for account key changes or a new SDK version.
- [Fetchhub Upgrade Guides](https://github.com/fetchai/genesis-fetchhub/tree/main/fetchhub-4): Check for mainnet activation plans for signing changes.
- [Fetch SDK Releases](https://github.com/fetchai/cosmos-sdk/releases): Check key registration and signature gas changes.
- [ASI:Chain](https://superintelligence.io/products/asi-chain/): Check for a plan that specifically moves existing Fetchhub accounts or funds.

## Open Questions
- Which wallets can sign P-256 or Ed25519 Fetchhub transfers, and can a mainnet spend confirm each path?
- What is the full cost of a custom-signature contract spend on Fetchhub?
