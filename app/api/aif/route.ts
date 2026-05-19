import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export interface AifRecord {
  fund_name: string;
  manager_amc: string;
  category: string;
  strategy_type: string;
  strategy_description?: string;
  inception_date?: string;
  returns_1y?: number | null;
  returns_2y?: number | null;
  returns_3y?: number | null;
  returns_5y?: number | null;
  returns_since_inception?: number | null;
  aum_cr?: number | null;
  min_investment_lakh?: number | null;
  benchmark?: string | null;
  risk_level?: string;
  source?: string;
  data_as_of?: string;
}

function loadData(): AifRecord[] {
  try {
    const filePath = join(process.cwd(), "data", "aif_data.json");
    return JSON.parse(readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sortBy = searchParams.get("sort") ?? "returns_1y";
  const strategyType = searchParams.get("type");

  let data = loadData();

  if (strategyType && strategyType !== "all") {
    data = data.filter((r) => r.strategy_type === strategyType);
  }

  data.sort((a, b) => {
    const av = (a as any)[sortBy] ?? -Infinity;
    const bv = (b as any)[sortBy] ?? -Infinity;
    return bv - av;
  });

  return NextResponse.json({ data, count: data.length });
}
