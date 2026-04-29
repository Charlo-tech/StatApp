"use client";

import { SignOutButton, UserButton } from "@clerk/nextjs";
import type { InvestorUpdate } from "@/lib/types";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

export default function FounderPortalPage() {
  const [loading, setLoading] = useState(false);
  const [workflowLoading, setWorkflowLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [current, setCurrent] = useState<InvestorUpdate | null>(null);
  const [history, setHistory] = useState<InvestorUpdate[]>([]);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  async function loadHistory() {
    try {
      const response = await fetch("/api/founder/history");
      const data = (await response.json()) as { updates?: InvestorUpdate[] };
      setHistory(data.updates ?? []);
    } finally {
      setHistoryLoading(false);
    }
  }

  useEffect(() => {
    const run = async () => {
      await loadHistory();
    };
    void run();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);

    const payload = {
      companyName: String(formData.get("companyName") ?? ""),
      month: String(formData.get("month") ?? ""),
      mrr: Number(formData.get("mrr") ?? 0),
      keyWins: String(formData.get("keyWins") ?? ""),
      challenges: String(formData.get("challenges") ?? ""),
      investorAsk: String(formData.get("investorAsk") ?? ""),
      tone: String(formData.get("tone") ?? "formal"),
      previousUpdate: String(formData.get("previousUpdate") ?? ""),
    };

    try {
      setHistoryLoading(true);
      const response = await fetch("/api/founder/generate-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { update?: InvestorUpdate };
      setCurrent(data.update ?? null);
      await loadHistory();
    } finally {
      setLoading(false);
    }
  }

  async function runWorkflow() {
    setWorkflowLoading(true);
    try {
      const response = await fetch("/api/workflow/run", { method: "POST" });
      const data = (await response.json()) as { shareUrl?: string };
      if (data.shareUrl) {
        setShareUrl(data.shareUrl);
      }
    } finally {
      setWorkflowLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-cyan-300">Founder Portal</p>
          <h1 className="text-2xl font-bold text-white">Monthly Investor Update Workspace</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
            Landing
          </Link>
          <Link href="/vc" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
            VC Portal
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
          <h2 className="text-lg font-semibold text-white">Generate new report</h2>
          <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
            <input name="companyName" required placeholder="Company name" className="input-dark" />
            <input name="month" required placeholder="Month (e.g. April 2026)" className="input-dark" />
            <input name="mrr" type="number" min="0" placeholder="MRR (USD)" className="input-dark" />
            <textarea name="keyWins" required rows={3} placeholder="Key wins" className="input-dark" />
            <textarea name="challenges" required rows={3} placeholder="Challenges" className="input-dark" />
            <textarea name="investorAsk" required rows={2} placeholder="Current investor ask" className="input-dark" />
            <select name="tone" className="input-dark">
              <option value="formal">Formal</option>
              <option value="casual">Casual</option>
              <option value="concise">Concise</option>
            </select>
            <textarea name="previousUpdate" rows={3} placeholder="Optional previous report for style matching" className="input-dark" />
            <button disabled={loading} className="btn-primary text-sm disabled:opacity-60">
              {loading ? "Generating..." : "Generate Report"}
            </button>
          </form>
        </article>

        <article className="glass rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white">Latest generated report</h2>
          {current ? (
            <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-200">{current.content}</pre>
          ) : (
            <p className="mt-3 text-sm text-slate-400">
              Generate a report and it will appear here.
            </p>
          )}
        </article>
      </section>

      <section className="glass mt-6 rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">Historical monthly reports</h2>
          <button
            onClick={runWorkflow}
            disabled={workflowLoading || history.length === 0}
            className="btn-primary text-sm disabled:opacity-60"
          >
            {workflowLoading ? "Running workflow..." : "Generate shareable workflow"}
          </button>
        </div>
        {shareUrl && (
          <p className="mb-3 text-sm text-cyan-200">
            Share link ready:{" "}
            <Link href={shareUrl} className="underline">
              {shareUrl}
            </Link>
          </p>
        )}
        {historyLoading ? (
          <p className="mt-3 text-sm text-slate-400">Loading history...</p>
        ) : history.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            No historical reports yet. Generate your first monthly update.
          </p>
        ) : (
          <div className="mt-4 grid gap-3">
            {history.map((item) => (
              <div key={item.id} className="rounded-xl border border-indigo-300/20 bg-slate-950/40 p-3">
                <p className="text-sm font-semibold text-slate-100">
                  {item.companyName} - {item.month}
                </p>
                <p className="text-xs text-slate-400">Tone: {item.tone}</p>
                <pre className="mt-2 line-clamp-4 whitespace-pre-wrap text-sm text-slate-300">
                  {item.content}
                </pre>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
