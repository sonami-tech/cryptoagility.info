# Internet Computer

## Rated Path
The rated path is a signed request to the ICP ledger to transfer funds from the calling principal. A direct signer uses a principal derived from the encoded public key. The ledger uses that principal as the account owner and charges the fee to the sending account. Internet Identity instead uses a canister-signed principal and delegates to user devices.

## Approach
The replica selects a verifier from the public key in the existing request envelope. The interface changelog records the addition of secp256k1 ECDSA and RSA for WebAuthn. A user can move funds to a principal tied to a key of the added type. The Network Nervous System elects and deploys replica releases through its normal upgrade process.

## Why This Level
Level 2 fits because the protocol reuses the signed-request rule that binds the encoded public key to the sender principal and lets that principal spend and pay fees from its ledger account. The HTTPS specification and changelog show that secp256k1 and WebAuthn RSA use this same rule. A principal derived from one scheme's encoded key does not accept another scheme as a fallback.

The strongest case for Level 1 is a controllerless canister that checks a custom signature on an anonymous call and holds and transfers its own ICP. A prototype measured about 3.8 million instructions for one ML-DSA-44 verification. The evidence leaves the full transfer fee and timely inclusion under heavy demand open.

## Evidence
> The IC supports multiple signature schemes, with details given in the following subsections.

Source: [IC interface specification](https://docs.internetcomputer.org/references/ic-interface-spec/), accessed 2026-11-30.

> Allow EdDSA on curve Ed25519 as a third WebAuthn signature scheme (alongside ECDSA P-256 and RSA PKCS#1v1.5).

Source: [IC interface spec changelog](https://docs.internetcomputer.org/references/ic-interface-spec/changelog/), accessed 2026-11-30.

> It can be used in call and query requests without a signature.

Source: [IC interface specification](https://docs.internetcomputer.org/references/ic-interface-spec/), accessed 2026-11-30.

> Setting the controller list to empty means no one can upgrade, reinstall, or delete the canister.

Source: [Trust in canisters](https://docs.internetcomputer.org/guides/canister-management/trust-in-canisters/), accessed 2026-11-30.

> Public key used to authenticate this request.

Source: [HTTPS Interface](https://docs.internetcomputer.org/references/ic-interface-spec/https-interface/), accessed 2026-11-30.

> Support RSA PKCS#1 v1.5 signatures in web authentication

Source: [IC Interface Spec Changelog, 0.18.1](https://docs.internetcomputer.org/references/ic-interface-spec/changelog/#0_18_1), accessed 2026-11-30.

> Only elected versions can be deployed to subnets.

Source: [NNS Proposal Types](https://docs.internetcomputer.org/references/nns-proposal-types/#topic-icosversionelection), accessed 2026-11-30.

> The caller pays `fee` tokens for the transfer.

Source: [ICRC-1 Transfer Rule](https://github.com/dfinity/ICRC-1/tree/main/standards/ICRC-1#icrc1_transfer), accessed 2026-11-30.

## Sources
- [IC interface specification](https://docs.internetcomputer.org/references/ic-interface-spec/): Lists the supported signature schemes (Ed25519, ECDSA on P-256 and secp256k1, WebAuthn, and canister signatures). It also defines self-authenticating and anonymous principals.
- [HTTPS interface](https://docs.internetcomputer.org/references/ic-interface-spec/https-interface/): Defines the request envelope, which must carry a public key from a supported scheme, and the delegation chains between keys.
- [IC interface spec changelog](https://docs.internetcomputer.org/references/ic-interface-spec/changelog/): Records when schemes were added: secp256k1 ECDSA in 0.15.4, RSA for WebAuthn in 0.18.1, and Ed25519 for WebAuthn in 0.62.0.
- [Internet Identity specification](https://docs.internetcomputer.org/references/internet-identity-spec/): Explains that per-app principals come from canister signatures and do not depend on the user's security devices.
- [Roadmap](https://internetcomputer.org/roadmap/): The page loads, but its milestone list does not render without a browser, so it was not checked for a scheme item.
- [Ledgers](https://docs.internetcomputer.org/guides/digital-assets/ledgers/): Shows a canister calling `icrc1_transfer` on the ICP ledger to send tokens from its own account.
- [Trust in canisters](https://docs.internetcomputer.org/guides/canister-management/trust-in-canisters/): Explains that a canister with no controllers cannot be upgraded or deleted by anyone except the NNS in exceptional cases.
- [Resource limits](https://docs.internetcomputer.org/references/resource-limits/): Gives the limit of 40 billion instructions per update call and 200 million per `inspect_message`.
- [Cycle costs](https://docs.internetcomputer.org/references/cycle-costs/): Gives the 5 million cycle base fee per update message, 1 cycle per Wasm32 instruction, and ingress fees that the receiving canister pays.
- [Motoko compiler plugins for fast computation](https://forum.dfinity.org/t/motoko-compiler-plugins-for-fast-computation/76041): A community thread that reports 3,806,359 instructions for one ML-DSA-44 verification in a research plugin with no audit.
- [What is ICP's post-quantum migration plan](https://forum.dfinity.org/t/what-is-icps-post-quantum-migration-plan-for-threshold-bls-and-bls-based-randomness/75099): A community question that asks for a migration plan, including user signatures. It had no official DFINITY answer when checked.
- [NNS Proposal Types](https://docs.internetcomputer.org/references/nns-proposal-types/): Defines the standing replica version election and deployment processes.
- [ICRC-1 Transfer Rule](https://github.com/dfinity/ICRC-1/tree/main/standards/ICRC-1#icrc1_transfer): Defines the sending account and the fee paid by the caller.
- [Interface Spec Changelog](https://docs.internetcomputer.org/references/ic-interface-spec/changelog/): Version 0.18.1 on August 4, 2021, added RSA PKCS#1 v1.5 signatures for WebAuthn, after Genesis. A request signed by such a key can call the ledger transfer. No such transfer was found, so the rating is In Development.

## Watch List
- [IC interface spec changelog commits feed](https://github.com/dfinity/developer-docs/commits/main/docs/references/ic-interface-spec/changelog.md.atom): Look for a new entry that adds a user signature scheme, such as ML-DSA, to the signatures section. Check the Atom feed for new commits.
- [DFINITY IC releases feed](https://github.com/dfinity/ic/releases.atom): Look for replica releases that accept a new request signature algorithm. Check the Atom feed and search the notes for "signature" and "quantum".
- [NNS governance proposals](https://dashboard.internetcomputer.org/governance): Look for proposals that elect replica versions with a new signature scheme or that change the root key. Filter by the IC OS and protocol canister topics.
- [Internet Identity releases feed](https://github.com/dfinity/internet-identity/releases.atom): Look for support for a new device or passkey algorithm. Check the Atom feed.
- [Roadmap](https://internetcomputer.org/roadmap/): Look for a cryptography item on post-quantum user signatures. Open it in a browser, because the milestone list needs JavaScript.
- [Post-quantum migration forum thread](https://forum.dfinity.org/t/what-is-icps-post-quantum-migration-plan-for-threshold-bls-and-bls-based-randomness/75099.rss): Look for an official DFINITY answer or a linked design. Check the RSS feed for new replies.

## Open Questions
- The roadmap milestone list did not render, so no one has checked it directly for a user signature item. The forum thread and the changelog show no official plan.
- The canister path may meet Level 1. Settle this with an end-to-end demonstration: a controllerless canister that holds ICP, receives an anonymous request with an ML-DSA signature, and transfers. Record its cycle cost and the audit status of its verifier.
- Verify the release dates for secp256k1 ECDSA and Ed25519 WebAuthn. The changelog puts the WebAuthn release out of date order.
- RSA in WebAuthn arrived after Genesis, in spec 0.18.1. Is there a public ICP transfer signed directly by an RSA WebAuthn key? Internet Identity transfers use canister signatures and do not show it. Ed25519 in WebAuthn, added in 0.62.0, reuses a launch algorithm and does not count as a new scheme.
- An anonymous call needs no signature, so a canister that accepts them pays for every ingress message. The cost of spam and the use of `inspect_message` as a filter are not measured.
