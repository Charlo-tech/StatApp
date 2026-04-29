import { getSupabaseAdmin } from "@/lib/supabase";
import type { InvestorUpdate } from "@/lib/types";
import { toWorkflowRows } from "@/lib/workflow";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ rows: [] });
  }

  let query = supabase
    .from("investor_updates")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (from) query = query.gte("month", from);
  if (to) query = query.lte("month", to);

  const { data } = await query;
  const reports: InvestorUpdate[] = (data ?? []).map((row) => ({
    id: row.id,
    createdAt: row.created_at,
    userId: row.user_id,
    companyName: row.company_name,
    month: row.month,
    mrr: row.mrr ?? undefined,
    keyWins: row.key_wins ?? undefined,
    challenges: row.challenges ?? undefined,
    investorAsk: row.investor_ask ?? undefined,
    tone: row.tone,
    content: row.content,
  }));

  const rows = toWorkflowRows(reports);
  return NextResponse.json({ rows });
}
