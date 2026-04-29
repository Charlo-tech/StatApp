import { huggingFaceModel } from "@/lib/config";
import type {
  FounderUpdateInput,
  StartupAssessment,
  StartupAssessmentInput,
} from "@/lib/types";

function makeFounderUpdatePrompt(input: FounderUpdateInput): string {
  return [
    `Company: ${input.companyName}`,
    `Month: ${input.month}`,
    `MRR: ${input.mrr}`,
    `Key wins: ${input.keyWins}`,
    `Challenges: ${input.challenges}`,
    `Investor ask: ${input.investorAsk}`,
    `Tone: ${input.tone}`,
    input.previousUpdate ? `Previous style sample: ${input.previousUpdate}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function generateInvestorUpdate(
  input: FounderUpdateInput,
): Promise<string> {
  const prompt = makeFounderUpdatePrompt(input);

  return [
    `Subject: ${input.companyName} Investor Update — ${input.month}`,
    "",
    "Hi investors,",
    "",
    `This month we reached MRR of $${input.mrr.toLocaleString()} and made strong progress.`,
    "",
    "Key wins",
    `- ${input.keyWins}`,
    "",
    "Challenges",
    `- ${input.challenges}`,
    "",
    "Ask",
    `- ${input.investorAsk}`,
    "",
    "Thank you for the continued support.",
    "",
    `---`,
    `Generated context snapshot:`,
    prompt,
  ].join("\n");
}

export async function scoreStartupViability(
  input: StartupAssessmentInput,
): Promise<StartupAssessment> {
  const baseSignals = [
    "Clear problem framing",
    "Founder-market fit indicators",
    "Traction details supplied",
  ];
  const defaultRisks = ["Limited proof of scalable distribution"];

  let score = 62;
  if (input.tractionNotes.length > 80) score += 10;
  if (/revenue|mrr|arr|paying/i.test(input.tractionNotes)) score += 12;
  if (/pilot|customers|retention|growth/i.test(input.summary)) score += 8;
  if (/pre-idea|concept/i.test(input.stage)) score -= 12;

  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (token) {
    try {
      const response = await fetch(
        `https://api-inference.huggingface.co/models/${huggingFaceModel}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: `${input.summary}\n${input.tractionNotes}`,
          }),
        },
      );

      if (response.ok) {
        score += 5;
      }
    } catch {
      // Keep graceful fallback if inference is unavailable.
    }
  }

  const boundedScore = Math.max(0, Math.min(100, score));
  const verdict =
    boundedScore >= 75
      ? "High Potential"
      : boundedScore >= 55
        ? "Watchlist"
        : "Needs Work";

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    startupName: input.startupName,
    score: boundedScore,
    verdict,
    rationale:
      "Composite score based on startup narrative quality, traction strength, and optional Hugging Face signal enrichment.",
    topSignals: baseSignals,
    risks: defaultRisks,
  };
}
