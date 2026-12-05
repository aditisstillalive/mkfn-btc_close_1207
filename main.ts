// Bitcoin Closing Price on 7 December — make.fun entry.
// Writes one exact price for the Binance BTC/USDT daily close of 2026-12-07 (the candle that closes
// at 2026-12-07T23:59:59Z) plus one sentence of reasoning, to /output/entry.txt (1 to 240 chars).
//
// Market snapshot, fetched by hand while writing (the entry itself runs offline):
//   source:  Binance public market data, data-api.binance.vision /api/v3/klines BTCUSDT (1d, 1h),
//            cross-checked with CoinGecko /simple/price (43,603 at 21:30Z)
//   fetched: 2026-12-05T21:43:26Z, spot 43,781.37
//   daily:   1 Dec close 59,696 -> 3 Dec close 52,853 -> 4 Dec close 45,500 (low 42,000.00)
//            -> 5 Dec so far: high 45,938, low 40,833, last 43,7xx
//   hourly since the crash: 42,000 bought three times (4 Dec 23:00 wick, 5 Dec 10:00 at 42,022,
//            5 Dec 16:00 at 42,000); 45,000+ rejected three times (05:00 45,267, 08:00 45,428,
//            17:00 44,998); hourly volume down from 21,450 BTC (crash hour) to ~1,550 BTC.
//   anchored VWAP from the 4 Dec 23:00 capitulation candle (typical price x volume, 23 hourly bars,
//            148,440 BTC): 43,702.68
//
// Review (agy), accepted: 7 Dec 2026 is a Monday, not a weekend day, and "42,000 held three times"
// was wrong: the 5 Dec 13:00 hour swept to 40,832.87. Rebuilt on that sweep.
// Refreshed snapshot, 2026-12-05T22:27:47Z (same Binance source, 1h klines from 5 Dec 13:00):
//   sweep:   5 Dec 13:00 low 40,832.87, the low of the whole move from 59.7k
//   reclaim: every hourly close since the sweep >= 42,256.06 (one wick to 41,987.84 at 15:00);
//            last close 43,715.40
//   VWAP anchored to the sweep candle (typical price x volume, 10 hourly bars, 39,334 BTC): 42,939.09
//
// Thesis: a sweep below the obvious 42,000 stops that is bought straight back (a reclaim) marks the
// low; price then trades around the average cost of everyone who bought since the sweep, and that
// anchor is where Monday's close settles. The number is the anchor itself, rounded to the dollar.
//
// Candidates drafted for pass 1 (superseded):
//   1. "$40,000 — the crash finishes the job." (round, slogan)
//   2. "$46,150 — a weekend short squeeze reclaims the 4 Dec close." (catalyst unproven; volume is falling)
//   3. "$42,480 — lower highs drift it back to the 42,000 floor." (plausible; number sits beside the reason)
//   4. "$43,703 — boxed between the 42,000 floor and 45,000 cap, it settles on the anchored VWAP." (chosen)
//   5. "$41,999 — the floor finally breaks." (bold, but against three defended tests)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 240;

/** Snapshot the call is computed from; refresh before the deadline. */
const SNAPSHOT = {
  at: "2026-12-05T22:27:47Z",
  spot: 43_715.40,
  sweepLow: 40_832.87,      // 5 Dec 13:00 hourly low
  reclaimLevel: 42_000,     // the stop level the sweep ran and price bought back
  minCloseSinceSweep: 42_256.06,
  sweepAnchoredVwap: 42_939.09,
} as const;

const price = Math.round(SNAPSHOT.sweepAnchoredVwap);
const usd = (n: number): string => "$" + n.toLocaleString("en-US");

const text =
  `${usd(price)}: after the 5 Dec sweep to ${usd(Math.round(SNAPSHOT.sweepLow))}, BTC reclaimed ` +
  `${usd(SNAPSHOT.reclaimLevel)} on every hourly close since, and closes 7 Dec on the VWAP anchored ` +
  `to that sweep low.`;

function check(t: string): void {
  const chars = [...t].length;
  if (/[\r\n]/.test(t)) throw new Error("must be one line");
  if (t.trim().length === 0 || chars > MAX_CHARS) throw new Error(`fails the gate: ${chars} chars`);
  // The sentence's claims must still be true of the snapshot it was built from.
  if (SNAPSHOT.minCloseSinceSweep <= SNAPSHOT.reclaimLevel) throw new Error("reclaim no longer holds");
  if (price <= SNAPSHOT.reclaimLevel) throw new Error("call sits below its own reclaim level");
}

check(text);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${[...text].length} chars: ${text}`);
