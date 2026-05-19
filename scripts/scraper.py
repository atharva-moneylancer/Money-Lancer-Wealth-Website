#!/usr/bin/env python3
"""
PMS Data Scraper — Money Lancer Wealth
=======================================
Two public data sources are used:

  1. PMSBazaar /Explore/PMS  — returns 1Y/3Y/5Y for featured strategies (no login needed)
  2. SEBI Monthly PM Report  — AUM + client counts per registered portfolio manager

NOTE: PMSBazaar individual strategy pages, the Comparison page, and pmsaifworld.com all
require an authenticated login and cannot be scraped without credentials. Short-period
returns (1M/3M/6M) are not publicly available.

Run manually:   python3 scripts/scraper.py
Cron (daily 2am): 0 2 * * * cd /path/to/money-lancer-wealth && python3 scripts/scraper.py

Requirements:
    pip install requests beautifulsoup4 lxml openpyxl
"""

import json, re, sys
from datetime import datetime
from pathlib import Path

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("Missing deps — run: pip install requests beautifulsoup4 lxml")
    sys.exit(1)

DATA_DIR = Path(__file__).parent.parent / "data"
DATA_DIR.mkdir(exist_ok=True)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}
TIMEOUT = 20
AS_OF = datetime.today().strftime("%B %Y")


# ─── Helpers ──────────────────────────────────────────────────────────────────
def to_float(s) -> float | None:
    if not s:
        return None
    cleaned = re.sub(r"[%,\s₹]", "", str(s)).strip()
    try:
        return float(cleaned)
    except ValueError:
        return None

def to_int(s) -> int | None:
    if not s:
        return None
    digits = re.sub(r"[^\d.]", "", str(s))
    try:
        return int(float(digits))
    except:
        return None


# ─── Source 1: PMSBazaar /Explore/PMS ─────────────────────────────────────────
def scrape_pmsbazaar() -> list[dict]:
    """
    Scrapes the public PMSBazaar Explore/PMS page.
    Returns 1Y, 3Y, 5Y and since-inception returns for featured strategies.
    Individual strategy pages and the comparison page require login.
    """
    url = "https://pmsbazaar.com/Explore/PMS"
    print(f"[PMSBazaar] Fetching {url} …")
    try:
        resp = requests.get(url, headers=HEADERS, timeout=TIMEOUT)
        resp.raise_for_status()
    except Exception as e:
        print(f"[PMSBazaar] Request failed: {e}")
        return []

    soup = BeautifulSoup(resp.text, "lxml")
    records = []

    # Fund cards — adjust selector if site structure changes
    cards = soup.select(".explore-card, .fund-card, [data-pms]")
    if not cards:
        # Fallback: parse any table rows with return columns
        for row in soup.select("table tbody tr"):
            cells = [td.get_text(strip=True) for td in row.select("td")]
            if len(cells) >= 4:
                records.append({
                    "strategy_name":          cells[0] if len(cells) > 0 else None,
                    "manager_amc":            cells[1] if len(cells) > 1 else None,
                    "category":               cells[2] if len(cells) > 2 else None,
                    "returns_1y":             to_float(cells[3]) if len(cells) > 3 else None,
                    "returns_3y":             to_float(cells[4]) if len(cells) > 4 else None,
                    "returns_5y":             to_float(cells[5]) if len(cells) > 5 else None,
                    "returns_since_inception": to_float(cells[6]) if len(cells) > 6 else None,
                    "source": "pmsbazaar.com/Explore/PMS",
                    "data_as_of": AS_OF,
                })
    else:
        for card in cards:
            name_el = card.select_one(".strategy-name, .fund-name, h4, h3")
            mgr_el  = card.select_one(".amc-name, .manager-name, .fund-house")
            cat_el  = card.select_one(".category, .style-box")
            ret_els = card.select(".ret-val, .return-cell, td.ret")
            rets    = [to_float(el.get_text()) for el in ret_els]
            records.append({
                "strategy_name":          name_el.get_text(strip=True) if name_el else None,
                "manager_amc":            mgr_el.get_text(strip=True)  if mgr_el  else None,
                "category":               cat_el.get_text(strip=True)  if cat_el  else None,
                "returns_1y":             rets[0] if len(rets) > 0 else None,
                "returns_3y":             rets[1] if len(rets) > 1 else None,
                "returns_5y":             rets[2] if len(rets) > 2 else None,
                "returns_since_inception": rets[3] if len(rets) > 3 else None,
                "source": "pmsbazaar.com/Explore/PMS",
                "data_as_of": AS_OF,
            })

    print(f"[PMSBazaar] {len(records)} records scraped")
    return records


# ─── Source 2: SEBI Monthly PM Report ─────────────────────────────────────────
# Known SEBI registration numbers for major portfolio managers.
# Get the full list from: https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doPmr=yes
# (option values in the pmrId dropdown, format: INP######@@INP######@@NAME)
SEBI_MANAGERS = {
    "ASK Investment Managers Limited":                       "INP000008066",
    "Motilal Oswal Asset Management Company Limited":        "INP000000670",
    "Stallion Asset Private Limited":                        "INP000006129",
    "Capitalmind Financial Services Private Limited":        "INP000005847",
    "Aequitas Investment Consultancy Pvt Ltd":               "INP000004417",
    "Sundaram Alternate Assets Ltd":                         "INP000006271",
    "Marcellus Investment Managers Private Limited":         "INP000006183",
    "Green Portfolio Pvt Ltd":                               "INP000006022",
    "Wallfort PMS And Advisory Services LLP":                "INP000006192",
    "Alchemy Capital Management Pvt Ltd":                    "INP000002748",
    "White Oak Capital Management Consultants LLP":          "INP000007985",
    "Abakkus Asset Manager LLP":                             "INP000007201",
}

def fetch_sebi_aum(year: int = None, month: str = None) -> list[dict]:
    """
    Fetches AUM and client data from SEBI's Monthly Portfolio Manager Report portal.
    Returns list of {manager_name, pmr_id, aum_cr, clients_total, data_month, data_year}.
    """
    now = datetime.today()
    year  = year  or now.year
    month = month or (now.replace(day=1) - __import__("datetime").timedelta(days=1)).strftime("%B")

    print(f"[SEBI] Fetching AUM for {month} {year} …")
    results = []

    session = requests.Session()
    session.headers.update(HEADERS)
    session.headers["Referer"] = "https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doPmr=yes"

    base_url = "https://www.sebi.gov.in/sebiweb/other/OtherAction.do"

    for manager, pmr_id in SEBI_MANAGERS.items():
        full_pmr = f"{pmr_id}@@{pmr_id}@@{manager}"
        try:
            resp = session.post(base_url, data={
                "doPmr": "yes",
                "pmrId": full_pmr,
                "year":  str(year),
                "month": month,
            }, timeout=TIMEOUT)

            soup = BeautifulSoup(resp.text, "lxml")
            # SEBI table typically has AUM and client count
            tables = soup.select("table")
            aum = None
            clients = None
            for table in tables:
                for row in table.select("tr"):
                    text = row.get_text(" ", strip=True).lower()
                    if "aum" in text or "asset" in text:
                        nums = re.findall(r"[\d,]+\.?\d*", row.get_text())
                        if nums:
                            aum = round(float(nums[-1].replace(",", "")), 2)
                    if "client" in text or "portfolio" in text:
                        nums = re.findall(r"[\d,]+", row.get_text())
                        if nums:
                            clients = int(nums[-1].replace(",", ""))

            results.append({
                "manager_name":   manager,
                "pmr_id":         pmr_id,
                "aum_cr":         aum,
                "clients_total":  clients,
                "data_month":     month,
                "data_year":      year,
            })
            print(f"  {manager[:40]:40s} AUM: {aum}")
        except Exception as e:
            print(f"  [WARN] {manager[:40]} — {e}")

    print(f"[SEBI] {len(results)} manager records fetched")
    return results


# ─── Merge helpers ─────────────────────────────────────────────────────────────
def merge_pms(fresh: list[dict], existing: list[dict]) -> list[dict]:
    """Upsert fresh into existing by strategy_name."""
    index = {r["strategy_name"]: i for i, r in enumerate(existing) if r.get("strategy_name")}
    for rec in fresh:
        name = rec.get("strategy_name")
        if name and name in index:
            existing[index[name]].update({k: v for k, v in rec.items() if v is not None})
        else:
            existing.append(rec)
    return existing

def enrich_with_sebi_aum(sebi: list[dict], pms: list[dict]) -> list[dict]:
    """Fill aum field in pms records using SEBI data matched by manager name."""
    for s in sebi:
        sebi_name = s["manager_name"].lower()[:20]
        for r in pms:
            amc = (r.get("manager_amc") or "").lower()
            if sebi_name in amc or amc[:20] in sebi_name:
                if s.get("aum_cr"):
                    r["aum"] = s["aum_cr"]
    return pms


# ─── Main ──────────────────────────────────────────────────────────────────────
def main():
    pms_path  = DATA_DIR / "pms_bazaar_data.json"
    sebi_path = DATA_DIR / "sebi_aum_data.json"
    meta_path = DATA_DIR / "scrape_metadata.json"

    existing = json.loads(pms_path.read_text()) if pms_path.exists() else []

    # Source 1 — PMSBazaar returns data
    fresh_pms = scrape_pmsbazaar()
    if fresh_pms:
        existing = merge_pms(fresh_pms, existing)

    # Source 2 — SEBI AUM data
    sebi_data = fetch_sebi_aum()
    if sebi_data:
        sebi_path.write_text(json.dumps(sebi_data, indent=2))
        existing = enrich_with_sebi_aum(sebi_data, existing)

    pms_path.write_text(json.dumps(existing, indent=2, ensure_ascii=False))
    print(f"\n[DONE] {len(existing)} PMS records written to {pms_path}")

    meta = json.loads(meta_path.read_text()) if meta_path.exists() else {}
    meta.update({
        "last_scraped":    datetime.utcnow().isoformat() + "Z",
        "pms_count":       len(existing),
        "pms_sources":     ["pmsbazaar.com/Explore/PMS", "sebi.gov.in/sebiweb/other/OtherAction.do"],
        "aif_count":       12,
        "aif_source":      "curated from fund disclosures",
        "data_limitation": (
            "PMSBazaar individual strategy pages and the Comparison page require login — "
            "1M/3M/6M returns are not publicly accessible. "
            "pmsaifworld.com also requires login. "
            "Returns data (1Y/3Y/5Y) is sourced from PMSBazaar /Explore/PMS and AMC public disclosures. "
            "AUM is from SEBI monthly portfolio manager reports."
        ),
    })
    meta_path.write_text(json.dumps(meta, indent=2))
    print(f"[META] Updated {meta_path}")


if __name__ == "__main__":
    main()
