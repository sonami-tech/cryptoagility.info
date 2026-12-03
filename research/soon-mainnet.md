# SOON Mainnet

## Rated Path

Rate ordinary transfers on SOON Mainnet, distinct from its svmBNB chain.

## Approach

The runtime checks a Solana-style transaction signature for the spending account and fee payer.

## Why This Level

Ethereum settlement does not set the rollup's account signature. The Solana roadmap does not establish adoption by SOON.

## Evidence

> Verify transaction signatures

Source: [Primary evidence](https://docs.soo.network/rpc/components/sendTransaction), accessed 2026-12-02.

## Sources

- [SOON describes its Ethereum rollup and Solana execution model.](https://docs.soo.network/introduction/soon-mainnet)
- [SOON shows how users build and sign Solana-style transactions.](https://docs.soo.network/developers/writing-to-network)
- [SOON publishes the mainnet connection and explorer details.](https://docs.soo.network/developers/network-info)
- [SOON’s client implements Ed25519 signature verification.](https://github.com/soonlabs/agave/blob/master/perf/src/sigverify.rs)
- [SOON documents the validation steps for submitted transactions.](https://docs.soo.network/rpc/components/sendTransaction)
- [SOON’s explorer records a transfer with one signer paying the fee.](https://explorer.soo.network/tx/Ui86Kb3zxMwKuicnAJ5meLLK1BMnWj4roHxCsgCzQFPhFCDYqMGfhxhW4JepsQf9xC8sVmiSoXDs95yesiYnXvp)

## Watch List

- [SOON Mainnet Documentation](https://docs.soo.network/introduction/soon-mainnet): Track user signature support and the economics of native transfers.
