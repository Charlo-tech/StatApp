"use client";

import type { WorkflowSnapshot } from "@/lib/types";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function SharedWorkflowPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [snapshot, setSnapshot] = useState<WorkflowSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!params.id || !token) {
        setError("Missing share token.");
        return;
      }
      const response = await fetch(
        `/api/workflow/snapshot/${params.id}?token=${token}`,
      );
      const data = (await response.json()) as {
        snapshot?: WorkflowSnapshot;
        error?: string;
      };
      if (!response.ok || !data.snapshot) {
        setError(data.error ?? "Unable to load snapshot.");
        return;
      }
      setSnapshot(data.snapshot);
    };
    void run();
  }, [params.id, token]);

  if (error) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 text-slate-200">
        <p>{error}</p>
        <Link href="/" className="mt-4 inline-block text-cyan-300">
          Back to landing
        </Link>
      </main>
    );
  }

  if (!snapshot) {
    return <main className="mx-auto max-w-4xl px-4 py-10 text-slate-300">Loading shared workflow...</main>;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="glass rounded-2xl p-6">
        <p className="text-sm text-cyan-300">Shared Workflow Snapshot</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">
          Founder Intelligence Summary
        </h1>
        <p className="mt-3 text-slate-300">{snapshot.summary}</p>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-slate-400">Reports</p>
          <p className="text-2xl font-semibold text-white">{snapshot.totalReports}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-slate-400">Average MRR</p>
          <p className="text-2xl font-semibold text-white">${snapshot.avgMrr}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-slate-400">Narrative Score</p>
          <p className="text-2xl font-semibold text-white">{snapshot.avgNarrativeScore}/100</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-slate-400">Fundability Score</p>
          <p className="text-2xl font-semibold text-white">{snapshot.avgFundabilityScore}/100</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <article className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">Top risk flags</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {snapshot.topRisks.map((risk) => (
              <li key={risk}>- {risk}</li>
            ))}
          </ul>
        </article>
        <article className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">Recommended next actions</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {snapshot.recommendations.map((rec) => (
              <li key={rec}>- {rec}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
