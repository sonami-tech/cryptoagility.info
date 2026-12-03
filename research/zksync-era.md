# ZKsync Era

## Rated Path

The rated path is a native Era smart account that holds ETH, starts its own transactions, and pays its own fees. Era calls the sender's account code to accept or reject the transaction. A passkey can be the only key on this path.

## Approach

Default accounts check secp256k1 ECDSA. Era v24 added the P-256 verifier without making a new account or fee model for it. Clave's native account can start with only a P-256 owner and validator and no optional modules. It uses the built-in verifier and pays the bootloader from its own ETH balance.

## Why This Level

Level 2 reuses Era's `validateTransaction` and `payForTransaction` rules and the same transaction format. Clave's code checks the passkey under those rules. Its secp256k1 path requires a registered owner and cannot spend from a passkey-only account. The ZKsync Improvement Proposal process can activate further built-in verifiers. Clave provides the passkey-only evidence. The ZKsync WebAuthn tutorial retains a secp256k1 owner. Custom native verifiers are the strongest case for Level 1. Full transfer fees, limits, and timely inclusion under heavy demand remain open.

Matter Labs announced on 2026-09-04 that the EraVM execution environment will retire, with the transition starting within six months. Funds in smart accounts will need action. EraVM now gets security maintenance only, and new features ship on Atlas. The ZKsync OS FAQ says native EraVM account abstraction is not supported there. The ZIP process still upgrades EraVM, as ZIP-20 shows, so Level 2 stays until the native account path closes. That retirement is the case for None.

## Evidence

> The `validateTransaction` method on the account is invoked. If this method executes successfully without reverting, the process moves to the next step.

Source: [Account Abstraction Design](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/design#steps-in-the-validation-process), accessed 2026-11-30.

> Smart Accounts are fully programmable, allowing for various customizations such as signature schemes, native multi-sig capabilities, spending limits, and application-specific restrictions.

Source: [Native Account Abstraction](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction), accessed 2026-11-30.

> The `P256Verify` precompile is available to validate secp256r1 signatures.

Source: [Signature Validation](https://docs.zksync.io/zksync-protocol/era-vm/account-abstraction/signature-validation#validating-secp256r1-signatures), accessed 2026-11-30.

> Use WebAuthn to transfer ETH.

Source: [Signing Transactions With WebAuthn](https://code.zksync.io/tutorials/signing-transactions-with-webauthn#what-you-will-build), accessed 2026-11-30.

> `_r1AddOwner(initialR1Owner);`

Source: [Clave Account Initialization](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/ClaveImplementation.sol#L60-L72), accessed 2026-11-30.

> `bool success = transaction.payToTheBootloader();`

Source: [Clave Fee Payment](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/ClaveImplementation.sol#L167-L184), accessed 2026-11-30.

> `valid = callVerifier(P256_VERIFIER, message, rs, pubKey);`

Source: [Clave Passkey Validator](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/validators/PasskeyValidator.sol#L78), accessed 2026-11-30.

> `if (OwnerManager._k1IsOwner(recoveredAddress)) {`

Source: [Clave Owner Check](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/handlers/ValidationHandler.sol#L40-L55), accessed 2026-11-30.

> ZIPs are used to propose upgrades to the ZKsync protocol.

Source: [ZKsync Improvement Proposals](https://docs.zknation.io/zksync-governance-proposals/zksync-improvement-proposals-zips.md), accessed 2026-11-30.

## Sources

- [Era Mainnet Launch](https://blog.matter-labs.io/gm-zkevm-171b12a26b36): Describes native account abstraction at launch.
- [EraVM Retirement Notice](https://www.zksync.io/blog/eravm-security-update): Announces that EraVM will retire and smart account funds will need action.
- [ZIP-20](https://forum.zknation.io/t/zip-20-zksync-v34-upgrade-for-eravm-chains/1331): Shows that the ZIP process still upgrades EraVM.
- [ZKsync OS FAQ](https://docs.zksync.io/zksync-network/zksync-os/faqs): States that native EraVM account abstraction is not supported on ZKsync OS.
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
- [Clave Native Account](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/ClaveImplementation.sol): Shows P-256 initialization, optional modules, direct ETH spending, and fee payment.
- [Clave Validation Handler](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/handlers/ValidationHandler.sol): Shows that secp256k1 validation requires a registered secp256k1 owner.
- [Clave Passkey Validator](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/validators/PasskeyValidator.sol): Uses the built-in P-256 verifier.
- [Clave Upgrade Manager](https://raw.githubusercontent.com/getclave/clave-contracts/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/managers/UpgradeManager.sol): Restricts upgrade authorization to the account itself.
- [ZKsync WebAuthn Tutorial Contract](https://code.zksync.io/tutorials/signing-transactions-with-webauthn/building-the-contracts#understanding-webauthn-signature-validation): Shows the retained secp256k1 owner in that example.
- [ZKsync Improvement Proposals](https://docs.zknation.io/zksync-governance-proposals/zksync-improvement-proposals-zips.md): Describes the standing governance route for Era protocol upgrades.

## Watch List

- [Era Node Releases](https://github.com/matter-labs/zksync-era/releases): Check release notes for new signature verifiers and changes to validation limits.
- [Era Contracts Releases](https://github.com/matter-labs/era-contracts/releases): Check release tags for changes to the bootloader and verifier contracts.
- [Draft ZIPs](https://forum.zknation.io/c/protocol-development/draft-zips/30): Check governance proposals for new account signature schemes and EraVM changes.
- [EraVM Retirement Notice](https://www.zksync.io/blog/eravm-security-update): Check for the transition date. Re-rate when native accounts close.
- [ZKsync Developer Announcements](https://github.com/zkSync-Community-Hub/zksync-developers/discussions/categories/announcements): Check discussions for mainnet upgrade scope and activation notices.
- [ZKsync Community Code](https://github.com/zksync-community-hub/community-code): Check tutorials and releases for native accounts with new signature schemes and full transfer benchmarks.

## Open Questions

- Can a mainnet transaction confirm a Clave account with a P-256 owner, no other keys or modules, and fees paid from its own balance?
- What does a full-strength custom signature cost on Era mainnet, including account validation, execution, and data fees, compared with a matched default-account transfer?
- Can a custom verifier fit sequencer validation limits without a built-in verifier or a classical fallback key?
