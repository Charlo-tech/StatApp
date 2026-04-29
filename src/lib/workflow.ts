import type { InvestorUpdate, WorkflowSnapshot } from "@/lib/types";

export type WorkflowReportRow = InvestorUpdate & {
  narrativeScore: number;
  fundabilityScore: number;
  riskFlags: string[];
};

function scoreNarrative(update: InvestorUpdate): number {
  let score = 55;
  if ((update.keyWins ?? "").length > 40) score += 12;
  if ((update.challenges ?? "").length > 40) score += 10;
  if ((update.investorAsk ?? "").length > 25) score += 10;
  if ((update.content ?? "").length > 350) score += 8;
  return Math.max(0, Math.min(100, score));
}

function scoreFundability(update: InvestorUpdate): number {
  const mrr = update.mrr ?? 0;
  let score = 40;
  if (mrr >= 1000) score += 15;
  if (mrr >= 5000) score += 15;
  if ((update.keyWins ?? "").toLowerCase().includes("customer")) score += 10;
  if ((update.keyWins ?? "").toLowerCase().includes("growth")) score += 10;
  if ((update.challenges ?? "").toLowerCase().includes("churn")) score -= 8;
  return Math.max(0, Math.min(100, score));
}

function detectRisks(update: InvestorUpdate): string[] {
  const risks: string[] = [];
  const challenges = (update.challenges ?? "").toLowerCase();
  const ask = (update.investorAsk ?? "").toLowerCase();
  if (!update.mrr || update.mrr <= 0) risks.push("No revenue baseline");
  if (challenges.includes("churn")) risks.push("Retention risk");
  if (challenges.includes("burn")) risks.push("Runway pressure");
  if (ask.includes("intro") || ask.includes("introduction")) {
    risks.push("Distribution dependency");
  }
  if (!update.investorAsk || update.investorAsk.length < 15) {
    risks.push("Weak investor ask clarity");
  }
  return risks.length ? risks : ["Execution uncertainty"];
}

export function toWorkflowRows(reports: InvestorUpdate[]): WorkflowReportRow[] {
  return reports.map((report) => ({
    ...report,
    narrativeScore: scoreNarrative(report),
    fundabilityScore: scoreFundability(report),
    riskFlags: detectRisks(report),
  }));
}

export function buildWorkflowSnapshot(input: {
  userId: string;
  reports: InvestorUpdate[];
}): Omit<WorkflowSnapshot, "id" | "createdAt"> {
  const rows = toWorkflowRows(input.reports);
  const sorted = [...rows].sort((a, b) => a.month.localeCompare(b.month));
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  const totalReports = rows.length;
  const avgMrr =
    totalReports > 0
      ? Math.round(
          rows.reduce((sum, row) => sum + (row.mrr ?? 0), 0) / totalReports,
        )
      : 0;
  const firstMrr = first?.mrr ?? 0;
  const lastMrr = last?.mrr ?? 0;
  const mrrTrendPercent =
    firstMrr > 0 ? Math.round(((lastMrr - firstMrr) / firstMrr) * 100) : 0;
  const avgNarrativeScore =
    totalReports > 0
      ? Math.round(
          rows.reduce((sum, row) => sum + row.narrativeScore, 0) / totalReports,
        )
      : 0;
  const avgFundabilityScore =
    totalReports > 0
      ? Math.round(
          rows.reduce((sum, row) => sum + row.fundabilityScore, 0) / totalReports,
        )
      : 0;

  const riskCount = new Map<string, number>();
  rows.forEach((row) =>
    row.riskFlags.forEach((risk) =>
      riskCount.set(risk, (riskCount.get(risk) ?? 0) + 1),
    ),
  );
  const topRisks = [...riskCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([risk]) => risk);

  const recommendations = [
    avgNarrativeScore < 70
      ? "Strengthen monthly reporting detail with measurable outcomes."
      : "Maintain reporting discipline and keep narrative measurable.",
    avgFundabilityScore < 65
      ? "Improve traction evidence before major fundraising outreach."
      : "Package traction trend in investor-ready format for outreach.",
    mrrTrendPercent <= 0
      ? "Prioritize repeatable growth channels to reverse flat momentum."
      : "Double down on channels driving positive MRR momentum.",
  ];

  const summary = `Across ${totalReports} reports, average fundability score is ${avgFundabilityScore}/100 with MRR trend at ${mrrTrendPercent}% and top risks around ${topRisks.join(", ")}.`;

  return {
    userId: input.userId,
    fromMonth: first?.month ?? null,
    toMonth: last?.month ?? null,
    totalReports,
    avgMrr,
    mrrTrendPercent,
    avgNarrativeScore,
    avgFundabilityScore,
    topRisks,
    recommendations,
    summary,
    shareToken: crypto.randomUUID(),
  };
}
