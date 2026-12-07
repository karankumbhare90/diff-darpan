import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  EyeOff,
  GitPullRequest,
  Info,
  Layers,
  MessageSquareText,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/config";

const TRUST_STATS = [
  { value: "14", label: "Rules in MVP", desc: "Hooks, effects, a11y, security & TS" },
  { value: "3", label: "Severity levels", desc: "Error, Warning, and Suggestion" },
  { value: "2", label: "Analysis layers", desc: "Static AST/ESLint first, AI second" },
  { value: "1", label: "Grouped comment", desc: "One clean review per pull request" },
];

const FEATURES = [
  {
    icon: Cpu,
    title: "React-Specific Rules",
    desc: "Catches missing effect dependencies, conditional hooks, setState in render, and missing list keys.",
  },
  {
    icon: Layers,
    title: "Static First, AI Second",
    desc: "Deterministic AST and ESLint rules find the bug. AI only explains why it breaks and drafts a minimal fix.",
  },
  {
    icon: MessageSquareText,
    title: "One Grouped Comment",
    desc: "Posts a single, structured review per PR instead of flooding your team with dozens of separate notifications.",
  },
  {
    icon: SlidersHorizontal,
    title: "Per-Repo Rule Control",
    desc: "Disable noisy rules or override severity thresholds per repository without touching global config.",
  },
  {
    icon: EyeOff,
    title: "Dry-Run Mode",
    desc: "Test rules on real repositories and inspect findings in the dashboard before posting anything to GitHub.",
  },
  {
    icon: Sparkles,
    title: "Honest Certainty",
    desc: "Static findings, AI explanations, and low-confidence items are clearly labelled everywhere.",
  },
];

const PIPELINE_STEPS = [
  "Verify webhook signature & ignore duplicate deliveries",
  "Fetch diff and changed files at head SHA",
  "Filter to .tsx, .jsx, .ts, .js and skip generated/lockfiles",
  "Parse each file once into an AST",
  "Run ESLint & custom React rules on changed lines",
  "Deduplicate & score by severity, file, and line",
  "Explain surviving findings with AI (static fallback on timeout)",
  "Post one grouped PR review & update check run",
];

const SAMPLE_RULES = [
  { id: "react-hooks/missing-dep", category: "Effects", severity: "Error" },
  { id: "react-hooks/conditional-hook", category: "Hooks", severity: "Error" },
  { id: "react/no-missing-key", category: "Lists", severity: "Warning" },
  { id: "a11y/img-alt", category: "Accessibility", severity: "Warning" },
  { id: "ts/no-explicit-any", category: "TypeScript", severity: "Warning" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* 1. Hero */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-[24px] leading-[32px] lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-ink">
                {siteConfig.siteTagline}
              </h1>
              <p className="text-[16px] leading-[26px] text-foreground">
                Install {siteConfig.siteName} on a repository and every pull
                request gets a focused React, TypeScript, and accessibility
                review — each finding with a line, a reason, and a minimal fix.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/sign-in"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
                >
                  Install on GitHub
                </Link>
                <a
                  href="#sample-review"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-card border border-border px-5 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
                >
                  See a Sample Review
                </a>
              </div>
            </div>

            {/* Live Product Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <GitPullRequest className="h-4 w-4 text-primary" strokeWidth={1.8} />
                    <span className="text-[14px] font-semibold text-ink">
                      PR #42: Add user profile page
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-neutral-bg text-neutral border border-border text-[12px] font-medium">
                    Sample review
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3 rounded-lg bg-background border border-border p-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
                          <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Error
                        </span>
                        <span className="font-mono text-[12px] text-ink">
                          react-hooks/missing-dep
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground">
                        useEffect is missing &apos;userId&apos; in its dependency array
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-muted-foreground shrink-0">
                      L42
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 rounded-lg bg-background border border-border p-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-bg text-warning border border-warning-border text-[12px] font-medium">
                          <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Warning
                        </span>
                        <span className="font-mono text-[12px] text-ink">
                          a11y/img-alt
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground">
                        Avatar &lt;img&gt; element is missing an alt attribute
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-muted-foreground shrink-0">
                      L67
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 rounded-lg bg-background border border-border p-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
                          <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
                          Suggestion
                        </span>
                        <span className="font-mono text-[12px] text-ink">
                          react/no-console-in-component
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground">
                        Remove debug console.log before merging
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-muted-foreground shrink-0">
                      L81
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust Strip */}
        <section className="mx-auto max-w-[1200px] px-4 py-6 lg:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-1"
              >
                <h6 className="text-[12px] leading-[18px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  {stat.label}
                </h6>
                <p className="text-[24px] leading-[32px] font-bold text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[13px] text-muted-foreground">{stat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Product Showcase */}
        <section
          id="sample-review"
          className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6"
        >
          <div className="space-y-4">
            <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
              Every finding with a line, a reason, and a minimal fix.
            </h2>
            <article className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
                    <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                    Error
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-neutral-bg text-neutral border border-border font-mono text-[12px] font-medium">
                    react-hooks/missing-dep
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-bg text-primary border border-primary-200 text-[12px] font-medium">
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={1.8} />
                    AI-explained
                  </span>
                </div>
                <span className="font-mono text-[13px] text-muted-foreground">
                  src/components/UserProfile.tsx:42
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-foreground">
                <strong className="text-ink">Why it breaks:</strong>{" "}
                <code>useEffect</code> reads <code>userId</code> without listing
                it in the dependency array, so navigating between profiles keeps
                showing the previous user&apos;s data.
              </p>
              <pre className="bg-background border border-border rounded-lg p-3 font-mono text-[13px] leading-[20px] text-foreground overflow-x-auto">
                <code>{`useEffect(() => {\n  fetchUserProfile(userId).then(setProfile);\n}, [userId]);`}</code>
              </pre>
            </article>
          </div>
        </section>

        {/* 4. Features Grid */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6 space-y-6">
          <div className="space-y-2">
            <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
              Built for React teams, not generic lint noise.
            </h2>
            <p className="text-[14px] leading-[22px] text-muted-foreground">
              Focused static analysis paired with concise, reviewable fix suggestions.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-3"
                >
                  <Icon className="h-6 w-6 text-primary" strokeWidth={1.8} />
                  <h3 className="text-[16px] leading-[24px] font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. How a Review Works */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <div className="space-y-4">
              <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
                Static first. AI second.
              </h2>
              <p className="text-[14px] leading-[22px] text-muted-foreground">
                Every review follows a deterministic pipeline so findings are
                reproducible and never invented by a model.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "AST and ESLint findings are deterministic",
                  "AI only explains surviving findings — never creates or hides them",
                  "Low-confidence explanations stay off GitHub",
                  "A failed AI call never fails the review",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" strokeWidth={1.8} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-3">
              <h3 className="text-[16px] font-semibold text-ink">
                8-Step Review Pipeline
              </h3>
              <ol className="space-y-2.5">
                {PIPELINE_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-[14px] text-foreground">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-accent text-white text-[12px] font-semibold tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 6. Rules Highlight */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            {/* Desktop/Tablet Table */}
            <div className="order-2 lg:order-1">
              <div className="hidden sm:block bg-card border border-border rounded-xl overflow-hidden">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-background border-b border-border">
                    <tr className="h-10">
                      <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                        Rule
                      </th>
                      <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                        Category
                      </th>
                      <th className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                        Severity
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SAMPLE_RULES.map((rule) => (
                      <tr key={rule.id} className="h-12">
                        <td className="px-4 font-mono text-[13px] text-ink">
                          {rule.id}
                        </td>
                        <td className="px-4 text-[14px] text-foreground">
                          {rule.category}
                        </td>
                        <td className="px-4 text-[13px] font-medium text-ink">
                          {rule.severity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards (no horizontal scroll) */}
              <div className="sm:hidden space-y-3">
                {SAMPLE_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-xl bg-card border border-border p-4 space-y-1"
                  >
                    <p className="font-mono text-[13px] font-medium text-ink">
                      {rule.id}
                    </p>
                    <p className="text-[13px] text-muted-foreground">
                      {rule.category} · {rule.severity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-3">
              <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
                Rules you can name, test, and turn off.
              </h2>
              <p className="text-[14px] leading-[22px] text-muted-foreground">
                Every rule in {siteConfig.siteName} has a passing fixture, a
                clean fixture, and a per-repository toggle so your team controls
                what blocks a merge.
              </p>
            </div>
          </div>
        </section>

        {/* 7. How It Works */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6 space-y-6">
          <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Up and running in minutes.
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {[
              {
                step: "1",
                title: "Install on GitHub",
                desc: "Connect your organisation or personal repositories in a few clicks.",
              },
              {
                step: "2",
                title: "Open a Pull Request",
                desc: "Every push triggers a fast, scoped AST + ESLint check.",
              },
              {
                step: "3",
                title: "Read One Grouped Review",
                desc: "Get clear explanations and minimal fixes without comment spam.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-card border border-border p-4 md:p-6 space-y-3"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-accent text-white text-[14px] font-bold tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-[16px] font-semibold text-ink">{item.title}</h3>
                <p className="text-[14px] leading-[22px] text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6">
          <div className="rounded-xl bg-accent-bg border border-border p-6 md:p-12 text-center space-y-4">
            <h2 className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px] font-semibold tracking-[-0.01em] text-ink">
              Review your next PR in minutes.
            </h2>
            <p className="text-[14px] leading-[22px] text-muted-foreground max-w-xl mx-auto">
              Start with dry-run mode on a test repository, inspect findings in
              the dashboard, and enable PR comments when your team is ready.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/sign-in"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                Install on GitHub
              </Link>
              <a
                href="#sample-review"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-card border border-border px-5 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
              >
                See a Sample Review
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
