# Terra Classic

## Rated Path

Rate LUNC spending on columbus-5. Terra's later chain is separate.

## Approach

The Cosmos application verifies the stored account key and charges the first signer. Additional key types reuse the bank send and fee rules.

## Why This Level

Mainnet release v4.2.0 supports alternate keys in the same spend and fee rules. The v4.2.1 patch uses a private SDK fork.

## Evidence

> This pr allows the usage of ed25519 keys for signatures.

Source: [Primary evidence](https://github.com/cosmos/cosmos-sdk/pull/24030), accessed 2026-12-02.

## Sources

- [Terra Classic connects its account verifier to the Cosmos SDK.](https://raw.githubusercontent.com/classic-terra/core/v4.2.0/app/app.go#L288-L298)
- [The Terra Classic wallet library implements account signing.](https://github.com/classic-terra/terra.js)
- [Terra Classic’s fee code debits the first signer.](https://raw.githubusercontent.com/classic-terra/core/v4.2.0/custom/auth/ante/fee.go#L99-L124)
- [The SDK added Ed25519 to user transaction signing.](https://github.com/cosmos/cosmos-sdk/pull/24030)
- [The SDK verifier supports Ed25519 and P-256.](https://raw.githubusercontent.com/cosmos/cosmos-sdk/v0.53.6/x/auth/ante/sigverify.go#L567-L603)
- [A Terra Classic contributor proposes a post-quantum wallet migration.](https://discourse.luncgoblins.com/t/post-quantum-roadmap-rfc-pre-formal-discussion/486)
- [The draft describes parallel signing with classical and post-quantum keys.](https://raw.githubusercontent.com/fragwuerdig/core/docs/pq/docs/pq-roadmap-rfc/05-roadmap-phases.md#phase-b-wallettx-path-pq-enabled)
- [The later patch pins a nonpublic SDK fork.](https://raw.githubusercontent.com/classic-terra/core/v4.2.1-patch.1/go.mod#L276)
- [v14_1 Upgrade](https://raw.githubusercontent.com/classic-terra/documents/main/proposals/v14_1-proposal.md): Mainnet halted at height 28,214,400 on April 17, 2026, for the Cosmos SDK 0.53 upgrade, which accepts Ed25519 account signatures. P-256 was already accepted on columbus-5, so it is treated as a launch scheme. No Ed25519 transfer is confirmed, so the rating is In Development.

## Watch List

- [Terra Classic Core Releases](https://github.com/classic-terra/core/releases): Review upgrade instructions for new native key types.
