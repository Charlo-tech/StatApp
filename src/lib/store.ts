import type { InvestorUpdate, StartupAssessment } from "@/lib/types";

const investorUpdates: InvestorUpdate[] = [];
const startupAssessments: StartupAssessment[] = [];

export function saveInvestorUpdate(update: InvestorUpdate): InvestorUpdate {
  investorUpdates.unshift(update);
  return update;
}

export function listInvestorUpdates(): InvestorUpdate[] {
  return investorUpdates;
}

export function saveStartupAssessment(
  assessment: StartupAssessment,
): StartupAssessment {
  startupAssessments.unshift(assessment);
  return assessment;
}

export function listStartupAssessments(): StartupAssessment[] {
  return startupAssessments;
}
