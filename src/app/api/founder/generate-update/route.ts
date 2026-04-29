import { generateInvestorUpdate } from "@/lib/ai";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { FounderUpdateInput } from "@/lib/types";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const input = (await request.json()) as FounderUpdateInput;

  if (!input.companyName || !input.month) {
    return NextResponse.json(
      { error: "companyName and month are required" },
      { status: 400 },
    );
  }

  const content = await generateInvestorUpdate(input);
  const saved = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    userId,
    companyName: input.companyName,
    month: input.month,
    mrr: input.mrr,
    keyWins: input.keyWins,
    challenges: input.challenges,
    investorAsk: input.investorAsk,
    tone: input.tone,
    content,
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    await supabase.from("investor_updates").insert({
      id: saved.id,
      user_id: userId,
      created_at: saved.createdAt,
      company_name: saved.companyName,
      month: saved.month,
      mrr: saved.mrr,
      key_wins: saved.keyWins,
      challenges: saved.challenges,
      investor_ask: saved.investorAsk,
      tone: saved.tone,
      content: saved.content,
    });
  }

  return NextResponse.json({ update: saved });
}
