import { getSupabaseAdmin } from "@/lib/supabase";
import type { WorkflowSnapshot } from "@/lib/types";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const token = new URL(request.url).searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 },
    );
  }

  const { data } = await supabase
    .from("workflow_snapshots")
    .select("*")
    .eq("id", id)
    .eq("share_token", token)
    .maybeSingle();

  if (!data) {
    return NextResponse.json({ error: "Snapshot not found" }, { status: 404 });
  }

  const snapshot: WorkflowSnapshot = {
    id: data.id,
    userId: data.user_id,
    createdAt: data.created_at,
    fromMonth: data.from_month,
    toMonth: data.to_month,
    totalReports: data.total_reports,
    avgMrr: data.avg_mrr,
    mrrTrendPercent: data.mrr_trend_percent,
    avgNarrativeScore: data.avg_narrative_score,
    avgFundabilityScore: data.avg_fundability_score,
    topRisks: data.top_risks ?? [],
    recommendations: data.recommendations ?? [],
    summary: data.summary,
    shareToken: data.share_token,
  };

  return NextResponse.json({ snapshot });
}
