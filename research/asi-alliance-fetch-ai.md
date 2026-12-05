# ASI Alliance (Fetch.ai)

## Rated Path
The rated path is a bank send of native FET on Fetchhub. The paying account can also be the only signer. Validator keys and the separate ASI:Chain design are out of scope.

## Approach
Fetchhub adopted an SDK version that accepts Ed25519 signatures in ordinary transactions, in addition to secp256k1 and P-256. The verifier checks that the public key matches the signer address and uses the key stored on the account. Fetchhub activates SDK changes through governance-approved software upgrades.

## Why This Level
Level 2 fits. Fetchhub reused the rule that verifies a bank send with the stored account key and charges the first signer by default. The old SDK rejected Ed25519 in the signature gas check. The version Fetchhub adopted admits it to the same verifier, with no secp256k1 signature required. A CosmWasm contract can check a custom signature. The outer transaction still needs a registered account signer. The 60,000 SDK gas charge covers loading an uncached contract.

## Evidence
> The chain identifier for our production network is **fetchhub-4**.

Source: [Active Networks](https://network.fetch.ai/docs/guides/ledger/references/active-networks), accessed 2026-11-30.

> case *ed25519.PubKey:

Source: [Fetch SDK Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go), accessed 2026-11-30.

> case *secp256r1.PubKey:

Source: [Fetch SDK Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go), accessed 2026-11-30.

> return sdkerrors.Wrap(sdkerrors.ErrInvalidPubKey, "ED25519 public keys are unsupported")

Source: [Fetch SDK v0.19.4 Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.19.4/x/auth/ante/sigverify.go#L389-L391), accessed 2026-11-30.

> // use first signer as default if no payer specified

Source: [Fetch SDK v0.20.0 Transaction Builder](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/tx/builder.go#L210-L226), accessed 2026-11-30.

> pubKey does not match signer address

Source: [Fetch SDK v0.20.0 Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/ante/sigverify.go#L93-L108), accessed 2026-11-30.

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
- [Fetch Node v0.14.1 Dependencies](https://raw.githubusercontent.com/fetchai/fetchd/v0.14.1/go.mod): Pins the SDK version before the Ed25519 account change.
- [Fetch Node v0.14.1 Application](https://raw.githubusercontent.com/fetchai/fetchd/v0.14.1/app/app.go): Selects the earlier SDK signature gas check.
- [Fetch SDK v0.19.4 Signature Checks](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.19.4/x/auth/ante/sigverify.go): Rejects Ed25519 account signatures before the upgrade.
- [Fetch SDK v0.20.0 Transaction Builder](https://raw.githubusercontent.com/fetchai/cosmos-sdk/v0.20.0/x/auth/tx/builder.go): Defaults to the first signer for fee payment.
- [Fetchhub v0.14.1 Upgrade Guide](https://raw.githubusercontent.com/fetchai/genesis-fetchhub/main/fetchhub-4/8-software-upgrade-v0.14.1.md): Documents an earlier use of the same governance and software upgrade process.
- [v0.15.0 Upgrade](https://raw.githubusercontent.com/fetchai/genesis-fetchhub/main/fetchhub-4/9-software-upgrade-v0.15.0.md): The upgrade at height 27,628,333 on June 1, 2026, added Ed25519 account signatures. P-256 arrived with fetchhub-4 in April 2022. A check of every validator’s Ed25519 key as an account found no stored account key. No transfer is confirmed, so the rating is In Development.

## Watch List
- [Fetch Node Releases](https://github.com/fetchai/fetchd/releases): Check for account key changes or a new SDK version.
- [Fetchhub Upgrade Guides](https://github.com/fetchai/genesis-fetchhub/tree/main/fetchhub-4): Check for mainnet activation plans for signing changes.
- [Fetch SDK Releases](https://github.com/fetchai/cosmos-sdk/releases): Check key registration and signature gas changes.
- [ASI:Chain](https://superintelligence.io/products/asi-chain/): Check for a plan that specifically moves existing Fetchhub accounts or funds.

## Open Questions
- Which wallets can sign P-256 or Ed25519 Fetchhub transfers, and can a mainnet spend confirm each path?
- What is the full cost of a custom-signature contract spend on Fetchhub?
