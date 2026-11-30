# Pi Network

## Rated Path

The rated path is a signed native PI payment from a Pi mainnet account. The official SDK guide shows the transaction and signature format for sending PI from an account that holds the key.

## Approach

Pi's payment guide builds a Stellar-format transaction and signs it with a Stellar key pair. The key implementation uses Ed25519. Adding a different native signer would require a protocol change. PiRC2 defines recurring payment allowances through an application contract. That interface does not define a new way to sign ordinary account payments.

## Why This Level

No Crypto Agility fits because the documented native account path has one signing scheme and no official migration plan. The strongest case for a higher level is the contract work associated with protocol upgrades. Testnet subscriptions demonstrate a specific payment feature. They do not show that a user can replace the native mainnet signer or use a custom verifier to control an ordinary PI balance.

## Evidence

> After you build the transaction, you need to sign with the developer's keypair.

Source: [Pi SDK Integration Guide](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md), accessed 2026-11-30.

> `transaction.sign(myKeypair);`

Source: [Pi SDK Integration Guide](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md), accessed 2026-11-30.

> Currently `Keypair` only supports ed25519.

Source: [Stellar Keypair Implementation](https://raw.githubusercontent.com/stellar/js-stellar-base/master/src/keypair.js), accessed 2026-11-30.

## Sources

- [Pi Open Network Announcement](https://minepi.com/blog/open-network-launch-date/): Identifies the mainnet and explains its external connectivity.
- [Pi SDK Integration Guide](https://github.com/pi-apps/pi-sdk-integration-guide/blob/main/README.md): Shows how to build and sign a native PI payment with Stellar keys.
- [Pi SDK Integration Guide, Raw Text](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md): Provides the text of the same signing instructions and code example.
- [Stellar Keypair Implementation](https://raw.githubusercontent.com/stellar/js-stellar-base/master/src/keypair.js): Identifies the signature type used by the Stellar key pair.
- [Pi Desktop Protocol Update](https://minepi.com/blog/solohost-pi-desktop-0-6-4/): Records the mainnet upgrade to Protocol 28.
- [Pi Ecosystem Summit Recap](https://minepi.com/blog/ecosystem-summit-recap/): Describes subscriptions on testnet.
- [PiRC2 Subscription Contract API](https://raw.githubusercontent.com/PiNetwork/PiRC/main/PiRC2/ReadMe.md): Defines the application interface for recurring payments.

## Watch List

- [Pi Requests for Comment](https://github.com/PiNetwork/PiRC): Check new proposals and commits for account signers, key migration, and native payment authorization.
- [Pi Blog Feed](https://minepi.com/feed/): Look for mainnet activation notices and wallet changes that name a new key type.
- [Pi Roadmap](https://minepi.com/roadmap/): Check roadmap updates for a native signature migration or contract-controlled accounts.
- [Pi SDK Integration Guide Repository](https://github.com/pi-apps/pi-sdk-integration-guide): Review guide changes for new account key types and transaction signing examples.

## Open Questions

- Can a mainnet user put native PI under a contract that checks a custom signature and withdraw without Ed25519 authorization? The subscription specification does not establish that path.
