import { getSupabaseAdmin, getSupabaseConfigStatus } from "@/lib/supabase";
import type { InvestorUpdate } from "@/lib/types";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and either NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY (or SUPABASE_SERVICE_ROLE_KEY) in .env, then restart the dev server.",
        configStatus: getSupabaseConfigStatus(),
      },
      { status: 500 },
    );
  }

  const { data } = await supabase
    .from("investor_updates")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const updates: InvestorUpdate[] = (data ?? []).map((row) => ({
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

  return NextResponse.json({ updates });
}
