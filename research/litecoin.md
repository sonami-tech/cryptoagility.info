# Litecoin

## Rated Path

The rated path is a base-layer transaction that spends LTC from outputs. Older key-based outputs use ECDSA. Taproot outputs can use a Schnorr key path or a committed script. The inputs fund both the transfer and its fee.

## Approach

Taproot added Schnorr with a new witness output that commits to a tweaked public key and can include a script tree. A Litecoin Core maintainer said Litecoin would follow Bitcoin's lead on post-quantum signing. Bitcoin's BIP 360 illustrates a script-only output with a different commitment, but it does not add a signing scheme or specify an upgrade for Litecoin.

## Why This Level

Level 3 fits because the first rule that needs a new design on the documented Taproot route is how an output commits to its spend condition. Litecoin Core shows that Taproot added a tweaked-key output, not just a new verifier for an existing output. Tapscript has a hook for new key types, the strongest case for Level 2, but Taproot still accepts a Schnorr key-path spend. A BIP 360-style design would replace that commitment with a script-tree root. No Litecoin proposal shows a verifier-only addition on a live output that rejects the old scheme.

## Evidence

> return secp256k1_schnorrsig_verify(secp256k1_context_verify, sigbytes.data(), msg.begin(), &pubkey);

Source: [Litecoin Core Schnorr Verification](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp), accessed 2026-11-30.

> return secp256k1_ecdsa_verify(secp256k1_context_verify, &sig, hash.begin(), &pubkey);

Source: [Litecoin Core ECDSA Verification](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp), accessed 2026-11-30.

> We'll be following Bitcoin's lead with this.

Source: [Litecoin Core Maintainer Reply](https://github.com/litecoin-project/litecoin/issues/1009#issuecomment-2712867717), accessed 2026-11-30.

> Key path spending (stack size is 1 after removing optional annex)

Source: [Litecoin Core Taproot Interpreter](https://github.com/litecoin-project/litecoin/blob/v0.21.2/src/script/interpreter.cpp#L1885-L1915), accessed 2026-11-30.

> New public key version softforks should be defined before this `else` block.

Source: [Litecoin Core Tapscript Interpreter](https://github.com/litecoin-project/litecoin/blob/v0.21.2/src/script/interpreter.cpp#L391-L406), accessed 2026-11-30.

> P2MR outputs commit to the Merkle root of a script tree without committing to an internal key.

Source: [Bitcoin BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki#design), accessed 2026-11-30.

> CAmount txfee_aux = nValueIn - value_out;

Source: [Litecoin Core Fee Check](https://github.com/litecoin-project/litecoin/blob/v0.21.2/src/consensus/tx_verify.cpp), accessed 2026-11-30.

## Sources

- [Litecoin Foundation Taproot Announcement](https://litecoin.com/news/taproot-is-now-available-on-litecoin-via-v0-21-1rc1-release-candidate): Describes Taproot and its signaling method.
- [Look Into Litecoin Activation Report](https://www.lookintolitecoin.com/post/breaking-taproot-activates-on-litecoin): Records mainnet activation of Taproot.
- [Litecoin Core Signature Code](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.2/src/pubkey.cpp): Implements the separate ECDSA and Schnorr checks.
- [Litecoin Improvement Proposals](https://github.com/litecoin-project/lips): Lists published changes to the protocol.
- [Litecoin Core Maintainer Reply](https://github.com/litecoin-project/litecoin/issues/1009#issuecomment-2712867717): Rejects a direct NTRU switch and points to Bitcoin's work.
- [Litecoin Foundation Interview Post](https://x.com/LTCFoundation/status/2126081929237901607): Shares Charlie Lee's suggestion that Litecoin could adopt a future upgrade early, without naming a scheme or activation plan.
- [LIP 3](https://raw.githubusercontent.com/litecoin-project/lips/master/lip-0003.mediawiki): Describes MWEB switch commitments, which protect amounts rather than authorize base-layer spends.
- [Litecoin Core Script Interpreter](https://github.com/litecoin-project/litecoin/blob/v0.21.2/src/script/interpreter.cpp): Defines the Taproot output commitment, its key path, and the Tapscript extension hook.
- [Litecoin Core Fee Check](https://github.com/litecoin-project/litecoin/blob/v0.21.2/src/consensus/tx_verify.cpp): Calculates the base-layer fee from input and output values.
- [Bitcoin BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki): Defines a script-only output that changes the Taproot commitment.
- [Taproot Key-Path Spend](https://litecoinspace.org/tx/49c70f79250c36e779b1fe2c03cc10a9018bde95bd667dcdc9698103e8c7d0bb): In block 3,224,378 on December 4, 2026, one P2TR input with a single Schnorr witness paid a 99-litoshi fee. Taproot activated at block 2,257,920 on May 5, 2022.
- [Earliest Key-Path Spend Found](https://litecoinspace.org/tx/b71324301902dd692b1e85e3366b781002a19da572b817a9f17b910d99e354e9): On June 16, 2023, in block 2,492,637, one P2TR input with a single 64-byte Schnorr signature paid a 147-litoshi fee. The scan sampled blocks from Taproot activation and read every block from 2,491,740 to 2,493,740.

## Watch List

- [Litecoin Improvement Proposals](https://github.com/litecoin-project/lips): Check the repository and pull requests for new signature or migration drafts.
- [Litecoin Core Releases](https://github.com/litecoin-project/litecoin/releases): Look for new spending rules or soft-fork activation parameters.
- [Litecoin Core Issues](https://github.com/litecoin-project/litecoin/issues): Look for a Litecoin-specific design or a proposal to adopt a Bitcoin change.
- [Litecoin Core Pull Requests](https://github.com/litecoin-project/litecoin/pulls): Check for a named scheme, an implementation, or tests for new spend rules.

## Open Questions

- Will Litecoin adopt a Bitcoin proposal as written, adapt it to its own network, or propose a different base-layer scheme?
- Is there a key-path Taproot spend before June 16, 2023? The scan sampled blocks and is not exhaustive.
- Official Litecoin documentation names Taproot and Schnorr validation but explains no way to spend with it. Litecoin Core cannot sign Taproot inputs. Sparrow-LTC can. The site rates Partially Live until an official route exists.
