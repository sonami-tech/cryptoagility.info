# Aptos

## Rated Path
The rated path is a native Aptos account that holds APT under one authentication key. A `SingleKey` account can authorize a payment and pay its own fees with one signature. It does not need a separate fee payer.

## Approach
Aptos adds a verifier and key and signature variants to its existing native authenticators. AIP-66 put P-256 passkeys into `SingleKey` and `MultiKey`. AIP-137 follows that pattern for SLH-DSA and adds a verification charge. Governance uses the existing feature flag system to turn a scheme on. Owners can rotate the authentication key without changing the address.

## Why This Level
Level 2 reuses the stored authentication-key check and the rule that the sender pays when there is no separate fee payer. AIP-66 uses the AIP-55 authenticator with a new P-256 key and signature variant. It shows how a passkey alone can authorize an APT transfer. On a P-256-only account, the stored authentication key does not match an old Ed25519 key. The SLH-DSA code adds another variant to the same path. The strongest case for Level 1 is user-written Move authentication, but public mainnet use at practical cost is not established. The derivable variant requires governance to register the verifier.

## Evidence
> New cryptographic algorithms can be added by updating `AnyPublicKey` and `AnySignature`.

Source: [AIP-55: Generalize Transaction Authentication and Support Arbitrary K-of-N MultiKey Accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/198fb8341291ec3b657ec034ba6c48edbc41358f/aips/aip-055-multikey-accounts.md), accessed 2026-11-30.

> In contrast, if accepted, Aptos governance can simply turn on post-quantum accounts as soon as rumors of a CRQC become sufficiently-worrisome.

Source: [AIP-137: Post-quantum Aptos accounts via SLH-DSA-SHA2-128s signatures](https://raw.githubusercontent.com/aptos-foundation/AIPs/198fb8341291ec3b657ec034ba6c48edbc41358f/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md), accessed 2026-11-30.

> /// Whether SLH-DSA-SHA2-128s signature scheme is enabled for transaction authentication.

Source: [aptos_features.rs (pinned)](https://raw.githubusercontent.com/aptos-labs/aptos-core/c7f8af62af80bedbf5b4824095fab0be29f9587c/types/src/on_chain_config/aptos_features.rs), accessed 2026-11-30.

> the ability to sign for an account can be transferred to another private key without changing its public address.

Source: [Aptos Docs: Rotating an Authentication Key](https://aptos.dev/build/guides/key-rotation), accessed 2026-11-30.

> The transaction (with the passkey signature and public key) is successfully submitted to the Aptos blockchain, and the APT is transferred to Bob's account.

Source: [AIP-66: Passkey Accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-066-passkey-accounts.md), accessed 2026-11-30.

> If there is no fee_payer, fee_payer = sender

Source: [Aptos Transaction Validation](https://github.com/aptos-labs/aptos-core/blob/c7f8af62af80bedbf5b4824095fab0be29f9587c/aptos-move/framework/aptos-framework/sources/transaction_validation.move#L664), accessed 2026-11-30.

## Sources
- [AIP-55: MultiKey accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-055-multikey-accounts.md): Defines the SingleKey and MultiKey authenticators, the `AnyPublicKey` and `AnySignature` enums, and K-of-N accounts that mix key types. A [pinned copy](https://raw.githubusercontent.com/aptos-foundation/AIPs/198fb8341291ec3b657ec034ba6c48edbc41358f/aips/aip-055-multikey-accounts.md) holds the quoted text.
- [AIP-66: Passkey Accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-066-passkey-accounts.md): Adds P-256 WebAuthn signatures as new `AnySignature` and `AnyPublicKey` variants for SingleKey and MultiKey accounts.
- [AIP-61: Keyless accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-061-keyless-accounts.md): Specifies accounts authenticated by OpenID Connect sign-in and a zero-knowledge proof, built on the AIP-55 authenticators.
- [AIP-137: SLH-DSA-SHA2-128s accounts](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md): Proposes SLH-DSA-SHA2-128s as an opt-in scheme with feature gating, key rotation through `rotate_authentication_key_call`, 7,856-byte signatures, verification about 5 times slower than Ed25519, and open CLI, indexer, and docs work. A [pinned copy](https://raw.githubusercontent.com/aptos-foundation/AIPs/198fb8341291ec3b657ec034ba6c48edbc41358f/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md) holds the quoted text.
- [aptos-core pull request 18300](https://github.com/aptos-labs/aptos-core/pull/18300): Adds the SLH-DSA-SHA2-128s transaction authenticator, gates it with feature flag 107, and adds a separate gas charge. The pull request records the merge.
- [aptos_features.rs](https://raw.githubusercontent.com/aptos-labs/aptos-core/mainnet/types/src/on_chain_config/aptos_features.rs): Defines `SLH_DSA_SHA2_128S_SIGNATURE = 107`, `ACCOUNT_ABSTRACTION = 85`, and `DERIVABLE_ACCOUNT_ABSTRACTION = 88`. A [pinned copy](https://raw.githubusercontent.com/aptos-labs/aptos-core/c7f8af62af80bedbf5b4824095fab0be29f9587c/types/src/on_chain_config/aptos_features.rs) holds the quoted text.
- [account_abstraction.move](https://raw.githubusercontent.com/aptos-labs/aptos-core/mainnet/aptos-move/framework/aptos-framework/sources/account/account_abstraction.move): Shows that `add_authentication_function` requires the account abstraction flag and that `register_derivable_authentication_function` requires the framework signer, which only a governance script can obtain.
- [AIP-104: Account Abstraction](https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-104-account-abstraction.md): Specifies Move-based authentication for any account, the `ACCOUNT_ABSTRACTION` feature flag, and the fixed gas limit for the authentication function.
- [Aptos Docs: Account Abstraction](https://aptos.dev/build/sdks/ts-sdk/account/account-abstraction): Shows how a user deploys an authentication module and enables it on an account.
- [Aptos Docs: Rotating an Authentication Key](https://aptos.dev/build/guides/key-rotation): Explains that the address stays fixed while the authentication key changes, and that unproven rotation exists for keys that cannot sign a rotation proof.
- [Mainnet feature bitmap](https://api.mainnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::features::Features): Exposes the active feature flags. On the access date, bit 107 was clear, bit 85 was clear, and bit 88 (derivable account abstraction) was set.
- [Testnet feature bitmap](https://api.testnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::features::Features): On the access date, bit 107 was clear and bit 85 was clear.
- [Devnet feature bitmap](https://api.devnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::features::Features): On the access date, bit 107 was set and bit 85 was set.
- [Mainnet gas schedule](https://api.mainnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::gas_schedule::GasScheduleV2): Lists the `txn.slh_dsa_sha2_128s.base` charge, the `txn.max_transaction_size_in_bytes` limit, and the `txn.max_aa_gas` cap for account abstraction.
- [Aptos Transaction Validation](https://github.com/aptos-labs/aptos-core/blob/c7f8af62af80bedbf5b4824095fab0be29f9587c/aptos-move/framework/aptos-framework/sources/transaction_validation.move): Checks the transaction authentication key against the stored key and uses the sender as the default fee payer.
- [AIP-66 Public Submission](https://github.com/aptos-foundation/AIPs/pull/317): Records when the passkey proposal opened for public review.
- [secp256k1 Transfer](https://explorer.aptoslabs.com/txn/547323352?network=mainnet): On April 11, 2024, account `0x717a…b745` sent APT with `aptos_account::transfer` and paid its own gas. The indexer records one `secp256k1_ecdsa` signature from the sender and no fee payer. The address derives from the secp256k1 key, so it never had an Ed25519 key.

## Watch List
- [Aptos AIPs folder](https://github.com/aptos-foundation/AIPs/tree/main/aips): Look for new signature scheme AIPs, such as ML-DSA or Falcon, and status changes to AIP-137 and AIP-104. Check the commit feed at `https://github.com/aptos-foundation/AIPs/commits/main.atom`.
- [aptos-core releases](https://github.com/aptos-labs/aptos-core/releases): Look for new authenticator variants, new feature flags, and changes to the SLH-DSA gas charge. Check the feed at `https://github.com/aptos-labs/aptos-core/releases.atom`.
- [Mainnet feature bitmap](https://api.mainnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::features::Features): Decode the `features` hex and check bit 107 (SLH-DSA) and bit 85 (account abstraction). Repeat for the [testnet bitmap](https://api.testnet.aptoslabs.com/v1/accounts/0x1/resource/0x1::features::Features).
- [Aptos governance portal](https://governance.aptosfoundation.org/): Look for proposals that enable flag 107 or flag 85 on mainnet.
- [aptos-ts-sdk pull request 802](https://github.com/aptos-labs/aptos-ts-sdk/pull/802): Look for the SDK support for SLH-DSA signing to merge and ship in a release.
- [AIP-137 discussion](https://github.com/aptos-foundation/AIPs/discussions/640): Look for decisions on HD wallet derivation, hedged signing, and hardware wallet support.

## Open Questions
- The account abstraction guide states that the feature is live on testnet, but the testnet bitmap had bit 85 clear on the access date. Confirm the current status of account abstraction on testnet.
- AIP-137 marks TypeScript SDK support as done, but its PR list shows SDK pull request 802 as unmerged, and the GitHub API reported that pull request as an open draft. CLI, indexer, and docs support are also unfinished.
- No cost data exists for a post-quantum verifier written in Move, and `txn.max_aa_gas` caps the authentication function. Check whether an SLH-DSA or ML-DSA Move verifier fits under the cap at practical cost, which bears on the Level 1 case.
- AIP-137 cites a 75-second SLH-DSA-SHA2-128s signing time on a Trezor Model T. Check whether hardware wallets plan support.
- No governance proposal to enable flag 107 on testnet or mainnet was checked in detail. Confirm at the next update whether one exists.
- Is there an earlier secp256k1-only transfer? The feature flag was on by December 2023.
- Is there a WebAuthn passkey-only transfer? Keyless transfers carry a required Aptos training signature and do not qualify.
