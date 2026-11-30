# Internet Computer

## Rated Path
The rated path is the signed ingress request that a user sends to the ICP ledger canister to move funds from the user's principal. The protocol checks the request signature against one of its supported schemes. These are Ed25519, ECDSA on P-256 or secp256k1, WebAuthn (ECDSA P-256, RSA PKCS#1 v1.5, or Ed25519), and canister signatures. A self-authenticating principal is the hash of one public key, so a new key type gives a new principal. Internet Identity principals come from canister signatures and stay the same when the user adds or removes devices. This path is rated because it directly authorizes ledger transfers from a user principal. Canister custody is covered as the alternative path.

## Approach
The protocol adds a new request signature scheme by a change to the interface specification and a replica upgrade that the Network Nervous System (NNS) approves. The interface changelog shows this pattern for secp256k1 ECDSA, RSA for WebAuthn, and Ed25519 for WebAuthn. After the upgrade, a user can create a key of the new type and move funds to the new principal. An Internet Identity user can instead add a device of the new type and keep the same principal. A canister can also hold ICP and run its own signature check in WebAssembly. It can do this with no controllers and accept anonymous calls, so no protocol change is needed for that path.

## Why This Level
Internet Computer meets the Level 2 rule. The protocol supports several user signature schemes, and new schemes arrive through an NNS-approved upgrade. Users then opt in with a new key or a new Internet Identity device.

The strongest case for Level 1 is the canister path. Any user can deploy a canister with an ML-DSA-44 verifier, remove all controllers, and have it transfer its own ICP after a valid signature arrives in an anonymous call. A community benchmark reports 3,806,359 instructions for one ML-DSA-44 verification. This is far below the 40 billion instruction limit for an update call. At 1 cycle per Wasm32 instruction plus a 5 million cycle base fee, the canister pays the cost and the user does not. The verifier was a research plugin with no audit, and no end-to-end spend from such a canister appears in the sources. The level stays at Level 2 until a full spend at practical cost is shown, but this is a strong case to review.

## Evidence
> The IC supports multiple signature schemes, with details given in the following subsections.

Source: [IC interface specification](https://docs.internetcomputer.org/references/ic-interface-spec/), accessed 2026-11-30.

> Allow EdDSA on curve Ed25519 as a third WebAuthn signature scheme (alongside ECDSA P-256 and RSA PKCS#1v1.5).

Source: [IC interface spec changelog](https://docs.internetcomputer.org/references/ic-interface-spec/changelog/), accessed 2026-11-30.

> It can be used in call and query requests without a signature.

Source: [IC interface specification](https://docs.internetcomputer.org/references/ic-interface-spec/), accessed 2026-11-30.

> Setting the controller list to empty means no one can upgrade, reinstall, or delete the canister.

Source: [Trust in canisters](https://docs.internetcomputer.org/guides/canister-management/trust-in-canisters/), accessed 2026-11-30.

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
- An anonymous call needs no signature, so a canister that accepts them pays for every ingress message. The cost of spam and the use of `inspect_message` as a filter are not measured.
