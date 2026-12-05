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
// Thesis: after a capitulation, a thin weekend trades the box around the volume-weighted price of
// everything bought since the wick, so Sunday's close settles on that anchor. The number is the
// anchor itself, rounded to the dollar, so price and reason are one mechanism.
//
// Candidates drafted:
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
  at: "2026-12-05T21:43:26Z",
  spot: 43_781.37,
  floor: 42_000,
  cap: 45_000,
  anchoredVwap: 43_702.68,
} as const;

const price = Math.round(SNAPSHOT.anchoredVwap);
const usd = (n: number): string => "$" + n.toLocaleString("en-US");

// Pass 2, after re-reading criteria 3 and 5: say why the box is real (each edge held three times,
// volume down ~93% from the crash hour), name the date instead of "Sunday", and anchor the VWAP to a
// checkable print ("the 4 Dec $42,000 low") rather than the jargon "capitulation wick".
const VOLUME_DROP_PCT = 90; // 21,450 -> ~1,550 BTC an hour is -93%; stated conservatively
const text =
  `${usd(price)}: with weekend volume down ${VOLUME_DROP_PCT}%, BTC stays boxed between the ` +
  `${usd(SNAPSHOT.floor)} floor and ${usd(SNAPSHOT.cap)} cap, each held three times, and closes ` +
  `7 Dec on the VWAP anchored to the 4 Dec ${usd(SNAPSHOT.floor)} low.`;

function check(t: string): void {
  const chars = [...t].length;
  if (t.trim().length === 0 || chars > MAX_CHARS) throw new Error(`fails the gate: ${chars} chars`);
  if (price <= SNAPSHOT.floor || price >= SNAPSHOT.cap) throw new Error("call left its own box");
}

check(text);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${[...text].length} chars: ${text}`);
