create table if not exists public.investor_updates (
  id text primary key,
  user_id text not null,
  created_at timestamptz not null default now(),
  company_name text not null,
  month text not null,
  mrr numeric,
  key_wins text,
  challenges text,
  investor_ask text,
  tone text not null,
  content text not null
);

create table if not exists public.startup_assessments (
  id text primary key,
  user_id text not null,
  created_at timestamptz not null default now(),
  startup_name text not null,
  score integer not null,
  verdict text not null,
  rationale text not null,
  top_signals jsonb not null default '[]'::jsonb,
  risks jsonb not null default '[]'::jsonb
);

create table if not exists public.workflow_snapshots (
  id text primary key,
  user_id text not null,
  created_at timestamptz not null default now(),
  from_month text,
  to_month text,
  total_reports integer not null,
  avg_mrr integer not null,
  mrr_trend_percent integer not null,
  avg_narrative_score integer not null,
  avg_fundability_score integer not null,
  top_risks jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  summary text not null,
  share_token text not null unique
);
