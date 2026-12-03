# Pi Network

## Rated Path

The rated path is a Pi mainnet account that signs a native PI payment. Pi's SDK guide uses Stellar-format Ed25519 keys for the signed transaction.

## Approach

Pi's published node build uses upstream Stellar Core v28.0.1, and Pi mainnet reports that version and Protocol 28. Classic accounts use Stellar's weighted signers. An account can set its master key weight to zero, and the source account pays the fee. Pi's own validators activated every protocol version from 20 through 28 using the same upgrade method. Protocol 19, activated on 2025-02-06, brought in CAP-40's signed-payload signer type, which still uses Ed25519. PiRC2 defines application payment allowances, not a transaction signer.

## Why This Level

Level 2 applies. Pi runs the same signer code that makes Stellar Level 2: a validator-approved upgrade can add a signer type to the existing weight check, and the source account still pays its own fee. Pi also has a standing upgrade process that it uses routinely. CAP-40 shows where a new signer type fits, but it is supporting evidence only, because it still uses Ed25519. Progress is No Public Plan because Pi has not published or adopted a plan for a new signer. Stellar's plan counts for Pi only if Pi adopts it. The strongest case for None is that Pi has never added a new scheme and has made no statement about one. That does not win, because code that the chain already runs is Level 2 evidence, and Level 2 can pair with No Public Plan.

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

> `CORE_REF?=v28.0.1`

Source: [Pi Node Build](https://github.com/PiCoreTeam/pi-node-docker/blob/aff5e9c7eb108c6dfad3d0972428509d25fe696a/Makefile#L4-L6), accessed 2026-12-02.

> This proposal makes no structural changes to transaction envelopes

Source: [Stellar CAP-40](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0040.md), accessed 2026-12-02.

> Subscription payments are currently available only on **Pi Testnet**

Source: [Pi Subscription Guide](https://developers.minepi.com/docs/subscriptions/Overview), accessed 2026-12-02.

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

- [Pi Mainnet API](https://api.mainnet.minepi.com/): Reports the running Stellar Core version and protocol.
- [Pi Node Build](https://github.com/PiCoreTeam/pi-node-docker/blob/aff5e9c7eb108c6dfad3d0972428509d25fe696a/Makefile#L4-L6): Selects Stellar Core v28.0.1.
- [Pi Protocol 19 Ledger](https://api.mainnet.minepi.com/ledgers/19105020): Records the activation of Protocol 19.
- [Stellar CAP-40](https://raw.githubusercontent.com/stellar/stellar-protocol/master/core/cap-0040.md): Adds a signer type to the existing signer check.
- [Pi Subscription Guide](https://developers.minepi.com/docs/subscriptions/Overview): Limits subscription contracts to Testnet.

## Watch List

- [Pi Requests for Comment](https://github.com/PiNetwork/PiRC): Check new proposals and commits for account signers, key migration, and native payment authorization.
- [Pi Blog Feed](https://minepi.com/feed/): Look for mainnet activation notices and wallet changes that name a new key type.
- [Pi Roadmap](https://minepi.com/roadmap/): Check roadmap updates for a native signature migration or contract-controlled accounts.
- [Pi SDK Integration Guide Repository](https://github.com/pi-apps/pi-sdk-integration-guide): Review guide changes for new account key types and transaction signing examples.

- [Pi Mainnet API](https://api.mainnet.minepi.com/): Check the protocol version for new activations.

## Open Questions

- Will Pi adopt Stellar's plan for a new classic signer, or publish its own?

- Can a mainnet user put native PI under a contract that checks a custom signature and withdraw without Ed25519 authorization? The subscription specification does not establish that path.
