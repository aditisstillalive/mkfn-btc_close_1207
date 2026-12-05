# mkfn-btc_close_1207

[![bounty](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/aditisstillalive/mkfn-btc_close_1207/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/aditisstillalive/mkfn-btc_close_1207/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the make.fun bounty **Bitcoin Closing Price on 7 December**: one exact price for the Binance BTC/USDT daily close of 7 December 2026, and one sentence of reasoning.

`main.ts` writes the call to `/output/entry.txt` (at most 240 characters). The market snapshot it is computed from (Binance public klines, cross-checked with CoinGecko) is recorded with its timestamp in the header and the `SNAPSHOT` constant. No network at run time, no secrets.

```sh
node main.ts                     # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts    # writes ./out/entry.txt for a local look
```

A forecast for a contest, not financial advice. License: MIT.
