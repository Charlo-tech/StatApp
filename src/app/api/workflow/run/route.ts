import { getSupabaseAdmin } from "@/lib/supabase";
import type { InvestorUpdate, WorkflowSnapshot } from "@/lib/types";
import { buildWorkflowSnapshot } from "@/lib/workflow";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 500 },
    );
  }

  const { data } = await supabase
    .from("investor_updates")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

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

  if (!reports.length) {
    return NextResponse.json(
      { error: "No founder reports found to run workflow." },
      { status: 400 },
    );
  }

  const snapshotData = buildWorkflowSnapshot({ userId, reports });
  const snapshot: WorkflowSnapshot = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...snapshotData,
  };

  await supabase.from("workflow_snapshots").insert({
    id: snapshot.id,
    user_id: snapshot.userId,
    created_at: snapshot.createdAt,
    from_month: snapshot.fromMonth,
    to_month: snapshot.toMonth,
    total_reports: snapshot.totalReports,
    avg_mrr: snapshot.avgMrr,
    mrr_trend_percent: snapshot.mrrTrendPercent,
    avg_narrative_score: snapshot.avgNarrativeScore,
    avg_fundability_score: snapshot.avgFundabilityScore,
    top_risks: snapshot.topRisks,
    recommendations: snapshot.recommendations,
    summary: snapshot.summary,
    share_token: snapshot.shareToken,
  });

  const shareUrl = `/shared/workflow/${snapshot.id}?token=${snapshot.shareToken}`;
  return NextResponse.json({ snapshot, shareUrl });
}
