import { NextRequest, NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

export const dynamic = "force-dynamic";
export const revalidate = 3600; // 1 hour

function loadData() {
  try {
    const filePath = join(process.cwd(), "data", "pms_bazaar_data.json");
    return JSON.parse(readFileSync(filePath, "utf-8")) as PmsRecord[];
  } catch {
    return [] as PmsRecord[];
  }
}

export interface PmsRecord {
  strategy_name: string;
  manager_amc: string;
  category: string;
  strategy_type: string;
  inception_date?: string;
  returns_1m?: number | null;
  returns_3m?: number | null;
  returns_6m?: number | null;
  returns_1y?: number | null;
  returns_2y?: number | null;
  returns_3y?: number | null;
  returns_5y?: number | null;
  returns_since_inception?: number | null;
  aum?: number | null;
  min_investment?: number | null;
  benchmark?: string | null;
  source?: string;
  data_as_of?: string;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sortBy = searchParams.get("sort") ?? "returns_1y";
  const category = searchParams.get("category");
  const strategyType = searchParams.get("type");

  let data = loadData();

  if (category) {
    data = data.filter((r) =>
      r.category?.toLowerCase().includes(category.toLowerCase())
    );
  }
  if (strategyType && strategyType !== "all") {
    data = data.filter((r) => r.strategy_type === strategyType);
  }

  // Sort descending by the requested field, nulls last
  data.sort((a, b) => {
    const av = (a as any)[sortBy] ?? -Infinity;
    const bv = (b as any)[sortBy] ?? -Infinity;
    return bv - av;
  });

  return NextResponse.json({ data, count: data.length });
}
