# ZKsync Era

## Rated Path

The rated path is a native Era smart account that holds ETH, starts its own transactions, and pays its own fees. Era calls the sender's account code to accept or reject the transaction. A passkey can be the only key on this path.

## Approach

Default accounts check secp256k1 ECDSA. Native accounts can run their own verifier, and Era v24 later added a built-in P-256 verifier without a new account or fee model. Clave's native account can start with only a P-256 owner and validator and no optional modules. It pays the bootloader from its own ETH balance. Clave's validator called a P-256 verifier contract before v24 and now calls the built-in verifier.

## Why This Level

Level 2 reuses Era's `validateTransaction` and `payForTransaction` rules and the same transaction format. Clave's code checks the passkey under those rules. Its secp256k1 path requires a registered owner and cannot spend from a passkey-only account. The ZKsync Improvement Proposal process can activate further built-in verifiers. Clave provides the passkey-only evidence, including a January 2024 mainnet transfer from an account with no secp256k1 owner or module. That transfer ran a P-256 verifier deployed as an ordinary contract, which is feasibility evidence for custom native verifiers. The ZKsync WebAuthn tutorial retains a secp256k1 owner. Custom native verifiers are the strongest case for Level 1. Full transfer fees, limits, and timely inclusion under heavy demand remain open.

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
- [Passkey-Only Transfer](https://explorer.zksync.io/tx/0x40e9130d48a4290dc2737cba834feb19d660eb33b6809f62f337f15179441983): Records a January 25, 2024, ETH transfer from Clave account `0x7b14…2b4a` with its own fee and no paymaster. The transaction trace shows the account calling validator `0xCD3D…B8BB`, which called verifier contract `0x840F…Ff20`.
- [Clave Account Implementation](https://explorer.zksync.io/address/0xdd4dD37B22Fc16DBFF3daB6Ecd681798c459f275#contract): Verified source of the account code at that transfer. At block 24963277, `k1ListOwners()` and `listModules()` on the account return empty arrays, and `r1ListOwners()` returns one key.
- [Clave Passkey Validator, January 2024](https://github.com/getclave/clave-contracts/blob/a22d48ab5c932f94dd90e4eae6303a35770b1762/contracts/validators/PasskeyValidatorConstant.sol): Sets the P-256 verifier to the deployed contract at `0x840F…Ff20`. It matches the [verified validator](https://explorer.zksync.io/address/0xCD3D81a81cF5c0207716077c32E0Da64c91Db8BB#contract).
- [Clave Validation Handler](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/handlers/ValidationHandler.sol): Shows that secp256k1 validation requires a registered secp256k1 owner.
- [Clave Passkey Validator](https://github.com/getclave/clave-contracts/blob/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/validators/PasskeyValidator.sol): Uses the built-in P-256 verifier.
- [Clave Upgrade Manager](https://raw.githubusercontent.com/getclave/clave-contracts/0719581143537dde145291a6ea45ac308c2d0f6c/contracts/managers/UpgradeManager.sol): Restricts upgrade authorization to the account itself.
- [ZKsync WebAuthn Tutorial Contract](https://code.zksync.io/tutorials/signing-transactions-with-webauthn/building-the-contracts#understanding-webauthn-signature-validation): Shows the retained secp256k1 owner in that example.
- [ZKsync Improvement Proposals](https://docs.zknation.io/zksync-governance-proposals/zksync-improvement-proposals-zips.md): Describes the standing governance route for Era protocol upgrades.
- Built-In Verifier Search (December 5, 2026): A scan of all `R1AddValidator` events to block 73,239,294 found 19,881 accounts on the Clave validator that calls the v24 verifier. These accounts made 470 self-paid transactions. Of these, 48 are plain ETH sends and 37 call the verifier. All 37 had a recovery module or a secp256k1 owner, so none qualify. The sampled earlier sends used a paymaster.

## Watch List

- [Era Node Releases](https://github.com/matter-labs/zksync-era/releases): Check release notes for new signature verifiers and changes to validation limits.
- [Era Contracts Releases](https://github.com/matter-labs/era-contracts/releases): Check release tags for changes to the bootloader and verifier contracts.
- [Draft ZIPs](https://forum.zknation.io/c/protocol-development/draft-zips/30): Check governance proposals for new account signature schemes and EraVM changes.
- [EraVM Retirement Notice](https://www.zksync.io/blog/eravm-security-update): Check for the transition date. Re-rate when native accounts close.
- [ZKsync Developer Announcements](https://github.com/zkSync-Community-Hub/zksync-developers/discussions/categories/announcements): Check discussions for mainnet upgrade scope and activation notices.
- [ZKsync Community Code](https://github.com/zksync-community-hub/community-code): Check tutorials and releases for native accounts with new signature schemes and full transfer benchmarks.

## Open Questions

- What does a full-strength custom signature cost on Era mainnet, including account validation, execution, and data fees, compared with a matched default-account transfer?
- Can a custom verifier fit sequencer validation limits without a built-in verifier or a classical fallback key?
- Is there a mainnet ETH transfer from a passkey-only account, with no module or secp256k1 owner, that called the v24 built-in verifier and paid its own fee? Until one is found, the shipped verifier rates In Development. The January 2024 Clave transfer used a user-deployed verifier, which does not count at Level 2. ZKsync SSO accounts were not checked.
- Does official ZKsync documentation give a passkey-only route any user can follow? The WebAuthn tutorial keeps a secp256k1 owner, and the SSO pages return 404.
