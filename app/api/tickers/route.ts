import { NextResponse } from "next/server";

/*
 * Lightweight proxy that fetches Indian market data from Google Finance.
 * Falls back to static snapshot if anything fails — the hero never shows empty.
 * Cached for 5 minutes via revalidate to stay under rate limits.
 */

interface TickerData {
  label: string;
  value: string;
  delta: string;
  up: boolean;
}

const SYMBOLS = [
  { id: "INDEXNSE:NIFTY_50",   label: "NIFTY 50" },
  { id: "INDEXBOM:SENSEX",     label: "SENSEX" },
  { id: "MCX:GOLD1!",          label: "GOLD ₹/10g" },
  { id: "USDINR",              label: "USD / INR" },
];

const FALLBACK: TickerData[] = [
  { label: "NIFTY 50",    value: "24,815.40", delta: "+0.42%", up: true },
  { label: "SENSEX",      value: "81,372.11", delta: "+0.38%", up: true },
  { label: "GOLD ₹/10g",  value: "76,210",    delta: "-0.12%", up: false },
  { label: "USD / INR",   value: "83.92",     delta: "+0.05%", up: true },
];

async function fetchGoogleFinance(symbol: string): Promise<{ price: number; change: number } | null> {
  try {
    const url = `https://www.google.com/finance/quote/${symbol}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: 300 },
    });
    const html = await res.text();

    // Extract price from data-last-price attribute
    const priceMatch = html.match(/data-last-price="([^"]+)"/);
    const changeMatch = html.match(/data-last-normal-market-change-percent="([^"]+)"/);

    if (priceMatch) {
      return {
        price: parseFloat(priceMatch[1]),
        change: changeMatch ? parseFloat(changeMatch[1]) : 0,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function formatIndianPrice(num: number, decimals = 2): string {
  if (num >= 10000) {
    // Indian comma formatting: 1,00,000
    const parts = num.toFixed(decimals).split(".");
    let intPart = parts[0];
    const decPart = parts[1];
    // Last 3 digits, then groups of 2
    if (intPart.length > 3) {
      const last3 = intPart.slice(-3);
      const rest = intPart.slice(0, -3);
      const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
      intPart = grouped + "," + last3;
    }
    return decimals > 0 ? `${intPart}.${decPart}` : intPart;
  }
  return num.toFixed(decimals);
}

export async function GET() {
  try {
    const results = await Promise.allSettled([
      fetchGoogleFinance("NIFTY_50:INDEXNSE"),
      fetchGoogleFinance("SENSEX:INDEXBOM"),
      fetchGoogleFinance("GOLD-USD"),
      fetchGoogleFinance("USD-INR"),
    ]);

    const tickers: TickerData[] = SYMBOLS.map((sym, i) => {
      const result = results[i];
      if (result.status === "fulfilled" && result.value) {
        const { price, change } = result.value;
        const isGold = sym.label.includes("GOLD");
        const isForex = sym.label.includes("USD");

        let formatted: string;
        if (isGold) {
          // Gold: show without decimals, in INR
          formatted = formatIndianPrice(price, 0);
        } else if (isForex) {
          formatted = price.toFixed(2);
        } else {
          formatted = formatIndianPrice(price, 2);
        }

        const deltaStr = `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`;

        return {
          label: sym.label,
          value: formatted,
          delta: deltaStr,
          up: change >= 0,
        };
      }
      return FALLBACK[i];
    });

    return NextResponse.json({ tickers, stale: false, ts: Date.now() }, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch {
    return NextResponse.json({ tickers: FALLBACK, stale: true, ts: Date.now() });
  }
}
