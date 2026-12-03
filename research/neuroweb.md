# NeuroWeb

## Rated Path

Rate the native NEURO spending path on OriginTrail's chain. TRAC is an asset on NeuroWeb, and NEURO pays fees.

## Approach

A Substrate transfer verifies a signature against the sender's account and charges that account. The runtime uses the same rule across signature types.

## Why This Level

The signed transfer and fee rules work across key variants. The upstream Polkadot proposal does not establish NeuroWeb adoption.

## Evidence

> pub type Signature = MultiSignature;

Source: [Primary evidence](https://github.com/OriginTrail/neuroweb/blob/v.1.6.0/runtime/src/lib.rs#L1259-L1309), accessed 2026-12-02.

## Sources

- [NeuroWeb publishes the runtime's signer types and transaction extensions.](https://github.com/OriginTrail/neuroweb/blob/v.1.6.0/runtime/src/lib.rs#L1259-L1309)
- [The pinned Polkadot SDK shows how each variant verifies the sender account ID.](https://github.com/paritytech/polkadot-sdk/blob/298f676c91d64f15f38ea7fd78f125c5889ab09c/substrate/primitives/runtime/src/lib.rs#L447-L458)
- [NeuroWeb documents its public wallet networks.](https://docs.neuroweb.ai/neuroweb-technical-information/rpc-endpoints)
- [The NeuroWeb bridge guide shows that users need NEURO to pay fees.](https://docs.neuroweb.ai/ethereum-neuroweb-trac-bridge)

## Watch List

- [NeuroWeb Runtime Releases](https://github.com/OriginTrail/neuroweb/releases): Look for new user signature types and transfers using them.
