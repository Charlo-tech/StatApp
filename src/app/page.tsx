import { auth } from "@clerk/nextjs/server";
import TypewriterHeadline from "@/components/TypewriterHeadline";
import Link from "next/link";

export default async function Home() {
  const { userId } = await auth();

  const trustedBy = [
    "iHub",
    "GrowthAfrica",
    "Villgro",
    "Nailab",
    "Antler EA",
    "Founders Factory",
  ];

  const whyCards = [
    {
      id: "01",
      title: "Deeper than chat",
      body: "Generic chat tools answer questions. StatApp runs the workflow from metrics to publish-ready investor communication.",
    },
    {
      id: "02",
      title: "Complete workflows",
      body: "Founders draft updates, VCs assess viability, and both sides work from structured, reusable operating context.",
    },
    {
      id: "03",
      title: "Local-first integrations",
      body: "Built for local execution with Africa's Talking messaging and M-Pesa payment rails ready in your stack.",
    },
  ];

  const platformCards = [
    {
      title: "Founder Notebooks",
      body: "Capture MRR, wins, challenges, and asks, then generate polished monthly updates in your preferred tone.",
    },
    {
      title: "VC Discovery",
      body: "Evaluate startup quality with structured scoring signals enriched by your Hugging Face dataset workflow.",
    },
    {
      title: "Historical Reports",
      body: "Review month-over-month investor updates and track storytelling quality over time.",
    },
    {
      title: "Deployments & APIs",
      body: "Expose generation and scoring endpoints for internal tooling, automations, and downstream systems.",
    },
  ];

  const pricing = [
    {
      tier: "Starter",
      price: "$0",
      desc: "For early founders validating monthly updates",
      points: ["1 monthly report", "Founder history", "Basic viability checks"],
    },
    {
      tier: "Pro",
      price: "$19",
      desc: "For active founders and angels",
      points: ["Unlimited reports", "Advanced tone control", "VC-ready exports"],
    },
    {
      tier: "Team",
      price: "$49",
      desc: "For funds and venture studios",
      points: ["Multi-user workspace", "Shared assessments", "API-first workflows"],
    },
  ];

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <p className="text-lg font-semibold text-white">StatApp</p>
        <div className="flex items-center gap-3">
          {userId ? (
            <Link href="/founder" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
              Open Portal
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-3 py-2 text-sm text-indigo-100">
                Sign in
              </Link>
              <Link href="/sign-up" className="btn-primary text-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6">
        <p className="text-center text-sm text-cyan-200">
          Decision-grade investor operations for founders and VCs
        </p>
        <h1 className="mx-auto mt-4 max-w-4xl text-center text-5xl font-semibold tracking-tight text-white md:text-6xl">
          <TypewriterHeadline text="The AI platform for founder updates and startup viability intelligence" />
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-center text-slate-300">
          StatApp handles discovery, narrative generation, monthly history, and
          VC scoring workflows in one operating layer.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/founder" className="btn-primary text-sm">
            Start building
          </Link>
          <Link
            href="/vc"
            className="rounded-xl border border-indigo-300/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-100"
          >
            Explore VC portal
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="glass rounded-2xl p-5">
          <p className="text-center text-xs uppercase tracking-[0.22em] text-slate-400">
            Trusted by startup teams and investor networks
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm text-slate-300 sm:grid-cols-3 lg:grid-cols-6">
            {trustedBy.map((company) => (
              <div key={company} className="rounded-lg border border-indigo-300/15 bg-slate-950/40 px-3 py-2">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-center text-3xl font-semibold text-white">
          Deeper than chat. Further than a form.
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {whyCards.map((item) => (
            <article key={item.id} className="glass rounded-2xl p-5">
              <p className="text-sm font-semibold text-cyan-300">{item.id}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-center text-3xl font-semibold text-white">
          Platform
        </h2>
        <p className="mt-3 text-center text-slate-300">
          One workflow layer for founder operations and venture intelligence.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {platformCards.map((item) => (
            <article key={item.title} className="glass rounded-2xl p-5">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-center text-3xl font-semibold text-white">
            Why teams choose this stack
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-slate-300">
            &quot;StatApp feels like an operator-grade command center for both sides of
            the fundraising table. Founders improve narrative quality fast, and VCs
            get structured signals instead of noisy pitch decks.&quot;
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <h2 className="text-center text-3xl font-semibold text-white">
          Start free. Scale when ready.
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {pricing.map((plan) => (
            <article key={plan.tier} className="glass rounded-2xl p-5">
              <p className="text-sm text-cyan-300">{plan.tier}</p>
              <p className="mt-1 text-3xl font-bold text-white">
                {plan.price}
                <span className="text-sm font-normal text-slate-400"> / month</span>
              </p>
              <p className="mt-2 text-sm text-slate-300">{plan.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {plan.points.map((point) => (
                  <li key={point}>- {point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
