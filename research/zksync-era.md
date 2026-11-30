# ZKsync Era

## Rated Path

Era rates the native account path because both default accounts and smart accounts can initiate transactions that spend their own funds. The protocol calls the sending account's validation code before it executes the transaction. This path is separate from the rollup's proof system.

## Approach

The default account checks secp256k1 ECDSA signatures. Smart accounts can use the built-in P-256 verifier added by the v24 protocol upgrade. This lets an account use a WebAuthn passkey to authorize a transfer. A new built-in verifier needs a protocol upgrade, but users can also deploy a verifier in their own account code.

## Why This Level

The design meets Level 2 because two built-in signature schemes can control funds through native accounts. Users can opt into P-256 through account code after the protocol adds the verifier. The strongest case for Level 1 is that users can deploy native accounts with custom verifiers without an upgrade. The cost of a complete transfer with a full-strength post-quantum verifier on Era is not established by the P-256 verifier charge or by a default-account transfer alone.

## Evidence

> The `validateTransaction` method on the account is invoked. If this method executes successfully without reverting, the process moves to the next step.

Source: [Account Abstraction Design](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/design#steps-in-the-validation-process), accessed 2026-11-30.

> Smart Accounts are fully programmable, allowing for various customizations such as signature schemes, native multi-sig capabilities, spending limits, and application-specific restrictions.

Source: [Native Account Abstraction](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction), accessed 2026-11-30.

> The `P256Verify` precompile is available to validate secp256r1 signatures.

Source: [Signature Validation](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/signature-validation#validating-secp256r1-signatures), accessed 2026-11-30.

> Use WebAuthn to transfer ETH.

Source: [Signing Transactions With WebAuthn](https://code.zksync.io/tutorials/signing-transactions-with-webauthn#what-you-will-build), accessed 2026-11-30.

## Sources

- [Era Mainnet Launch](https://blog.matter-labs.io/gm-zkevm-171b12a26b36): Describes native account abstraction at launch.
- [Native Account Abstraction](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction): Explains that native accounts can define custom signature schemes.
- [Account Abstraction Design](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/design): Describes when Era runs the account's validation code.
- [Building Smart Accounts](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/building-smart-accounts): Describes account deployment, custom signatures, and validation restrictions.
- [DefaultAccount Source](https://raw.githubusercontent.com/matter-labs/era-contracts/main/system-contracts/contracts/DefaultAccount.sol): Shows the signature check in the default account.
- [Signature Validation](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/signature-validation): Documents secp256k1 and P-256 verification.
- [v24 Protocol Upgrade](https://github.com/zkSync-Community-Hub/zksync-developers/discussions/519): Describes the addition of P-256 and records completion of the mainnet upgrade.
- [Signing Transactions With WebAuthn](https://code.zksync.io/tutorials/signing-transactions-with-webauthn): Shows how a passkey can authorize an ETH transfer from a native smart account.
- [P256Verify Source](https://raw.githubusercontent.com/matter-labs/era-contracts/main/system-contracts/contracts/precompiles/P256Verify.yul): Gives the gas charge for the P-256 circuit call, not the full wallet cost.
- [Era Transfer Record](https://zksync.blockscout.com/api/v2/transactions/0xf6386440cace4a465525132f6bd49a232eb7891111814d4970d4779992422139): Gives gas use for one default-account ETH transfer as a reference point.
- [About ZKsync Era](https://docs.zksync.io/zksync-network/zksync-era): Identifies EraVM as Era's execution environment.
- [ZIP-18](https://forum.zknation.io/t/zip-18-resubmission-of-the-zksync-v31-upgrade/1163): Distinguishes Era protocol changes from ZKsync OS changes in the v31 upgrade.

## Watch List

- [Era Node Releases](https://github.com/matter-labs/zksync-era/releases): Check release notes for new signature verifiers and changes to validation limits.
- [Era Contracts Releases](https://github.com/matter-labs/era-contracts/releases): Check release tags for changes to the bootloader and verifier contracts.
- [Draft ZIPs](https://forum.zknation.io/c/protocol-development/draft-zips/30): Check governance proposals for new account signature schemes and EraVM changes.
- [ZKsync Developer Announcements](https://github.com/zkSync-Community-Hub/zksync-developers/discussions/categories/announcements): Check discussions for mainnet upgrade scope and activation notices.
- [ZKsync Community Code](https://github.com/zksync-community-hub/community-code): Check tutorials and releases for native accounts with new signature schemes and full transfer benchmarks.

## Open Questions

- What does a full-strength custom signature cost on Era mainnet, including account validation, execution, and data fees, compared with a matched default-account transfer?
- Can a custom verifier fit sequencer validation limits without a built-in verifier or a classical fallback key?
