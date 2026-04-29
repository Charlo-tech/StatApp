import { scoreStartupViability } from "@/lib/ai";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { StartupAssessmentInput } from "@/lib/types";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const input = (await request.json()) as StartupAssessmentInput;

  if (!input.startupName || !input.summary) {
    return NextResponse.json(
      { error: "startupName and summary are required" },
      { status: 400 },
    );
  }

  const assessment = await scoreStartupViability(input);
  const saved = { ...assessment, userId };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    await supabase.from("startup_assessments").insert({
      id: saved.id,
      user_id: userId,
      created_at: saved.createdAt,
      startup_name: saved.startupName,
      score: saved.score,
      verdict: saved.verdict,
      rationale: saved.rationale,
      top_signals: saved.topSignals,
      risks: saved.risks,
    });
  }

  return NextResponse.json({ assessment: saved });
}
