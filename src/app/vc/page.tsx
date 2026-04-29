"use client";

import { SignOutButton, UserButton } from "@clerk/nextjs";
import type { StartupAssessment } from "@/lib/types";
import { FormEvent, useState } from "react";
import Link from "next/link";

export default function VcPortalPage() {
  const [loading, setLoading] = useState(false);
  const [assessment, setAssessment] = useState<StartupAssessment | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);

    const payload = {
      startupName: String(formData.get("startupName") ?? ""),
      sector: String(formData.get("sector") ?? ""),
      stage: String(formData.get("stage") ?? ""),
      summary: String(formData.get("summary") ?? ""),
      tractionNotes: String(formData.get("tractionNotes") ?? ""),
    };

    try {
      const response = await fetch("/api/vc/assess-startup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { assessment?: StartupAssessment };
      setAssessment(data.assessment ?? null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-cyan-300">VC Portal</p>
          <h1 className="text-2xl font-bold text-white">Startup Viability Assessment</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
            Landing
          </Link>
          <Link href="/founder" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
            Founder Portal
          </Link>
          <UserButton />
          <SignOutButton>
            <button className="btn-primary text-sm">
              Sign out
            </button>
          </SignOutButton>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">Assess startup</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <input name="startupName" required placeholder="Startup name" className="input-dark" />
            <input name="sector" placeholder="Sector (e.g. Fintech)" className="input-dark" />
            <input name="stage" placeholder="Stage (e.g. Pre-seed)" className="input-dark" />
            <textarea name="summary" required rows={4} placeholder="Startup summary" className="input-dark" />
            <textarea name="tractionNotes" required rows={4} placeholder="Traction notes and key metrics" className="input-dark" />
            <button disabled={loading} className="btn-primary text-sm disabled:opacity-60">
              {loading ? "Scoring..." : "Run Viability Score"}
            </button>
          </form>
        </article>

        <article className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">Assessment result</h2>
          {assessment ? (
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-lg font-semibold text-slate-100">
                {assessment.startupName}: {assessment.score}/100
              </p>
              <p className="inline-block rounded-full bg-indigo-500/20 px-2 py-1 text-xs font-medium text-indigo-100">
                Verdict: {assessment.verdict}
              </p>
              <p className="text-slate-300">{assessment.rationale}</p>
              <div>
                <p className="font-semibold text-slate-100">Top signals</p>
                <ul className="list-inside list-disc text-slate-300">
                  {assessment.topSignals.map((signal) => (
                    <li key={signal}>{signal}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-400">
              Submit a startup profile to get viability insights.
            </p>
          )}
        </article>
      </section>
    </main>
  );
}
