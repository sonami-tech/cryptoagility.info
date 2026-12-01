# Pi Network

## Rated Path

The rated path is a Pi mainnet account that signs a native PI payment. Pi's SDK guide uses Stellar-format Ed25519 keys for the signed transaction.

## Approach

Pi Core publishes a node build that uses Stellar Core. A new scheme on the rated path needs a native signer that can authorize the payment and its fees. PiRC2 defines application payment allowances, not a transaction signer.

## Why This Level

None fits because the reviewed Pi sources do not show a plan or official discussion for a new native signer. Pi Testnet reported Protocol 30 at the source check. Stellar's work on that protocol is the strongest case for a higher level. CAP-87 adds ML-DSA for contracts and leaves transaction signatures on Ed25519. Pi has not documented adopting Stellar's separate native signer plan.

## Evidence

> After you build the transaction, you need to sign with the developer's keypair.

Source: [Pi SDK Integration Guide](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md), accessed 2026-11-30.

> `transaction.sign(myKeypair);`

Source: [Pi SDK Integration Guide](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md), accessed 2026-11-30.

> Currently `Keypair` only supports ed25519.

Source: [Stellar Keypair Implementation](https://raw.githubusercontent.com/stellar/js-stellar-base/master/src/keypair.js), accessed 2026-11-30.

> `ARG CORE_REPO=https://github.com/stellar/stellar-core.git`

Source: [Pi Core Team Node Build](https://github.com/PiCoreTeam/pi-node-docker/blob/organization-mainnet/Dockerfile.core#L13), accessed 2026-11-30.

> `"current_protocol_version": 30,`

Source: [Pi Testnet Network Metadata](https://api.testnet.minepi.com/), accessed 2026-11-30.

> This proposal deliberately covers contract-level signature verification only.

Source: [Stellar CAP-87: ML-DSA Verification](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0087.md), accessed 2026-11-30.

## Sources

- [Pi Open Network Announcement](https://minepi.com/blog/open-network-launch-date/): Identifies the mainnet and explains its external connectivity.
- [Pi SDK Integration Guide](https://github.com/pi-apps/pi-sdk-integration-guide/blob/main/README.md): Shows how to build and sign a native PI payment with Stellar keys.
- [Pi SDK Integration Guide, Raw Text](https://raw.githubusercontent.com/pi-apps/pi-sdk-integration-guide/main/README.md): Provides the text of the same signing instructions and code example.
- [Stellar Keypair Implementation](https://raw.githubusercontent.com/stellar/js-stellar-base/master/src/keypair.js): Identifies the signature type used by the Stellar key pair.
- [Pi Desktop Protocol Update](https://minepi.com/blog/solohost-pi-desktop-0-6-4/): Records the mainnet upgrade to Protocol 28.
- [Pi Ecosystem Summit Recap](https://minepi.com/blog/ecosystem-summit-recap/): Describes subscriptions on testnet.
- [PiRC2 Subscription Contract API](https://raw.githubusercontent.com/PiNetwork/PiRC/main/PiRC2/ReadMe.md): Defines the application interface for recurring payments.
- [Pi Core Team Node Build](https://github.com/PiCoreTeam/pi-node-docker/blob/organization-mainnet/Dockerfile.core): Shows where the Pi node build gets Stellar Core.
- [Pi Testnet Network Metadata](https://api.testnet.minepi.com/): Reports Testnet protocol and node versions.
- [Stellar CAP-87: ML-DSA Verification](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0087.md): Limits the added checks to contracts and leaves the network signature scheme unchanged.
- [Stellar Quantum Preparedness Plan](https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan): Separates contract verifiers from the proposed native signer work.

## Watch List

- [Pi Requests for Comment](https://github.com/PiNetwork/PiRC): Check new proposals and commits for account signers, key migration, and native payment authorization.
- [Pi Blog Feed](https://minepi.com/feed/): Look for mainnet activation notices and wallet changes that name a new key type.
- [Pi Roadmap](https://minepi.com/roadmap/): Check roadmap updates for a native signature migration or contract-controlled accounts.
- [Pi SDK Integration Guide Repository](https://github.com/pi-apps/pi-sdk-integration-guide): Review guide changes for new account key types and transaction signing examples.

## Open Questions

- Can a mainnet user put native PI under a contract that checks a custom signature and withdraw without Ed25519 authorization? The subscription specification does not establish that path.
