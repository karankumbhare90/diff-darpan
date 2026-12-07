import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  GitPullRequest,
  Info,
  MoreHorizontal,
  Search,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const COLOR_SWATCHES = [
  { name: "Primary", hex: "#0F766E", className: "bg-primary text-white" },
  { name: "Primary Hover", hex: "#0D5C56", className: "bg-primary-hover text-white" },
  { name: "Accent Bg", hex: "#E6F4F1", className: "bg-accent-bg text-primary border border-border" },
  { name: "Amber Accent", hex: "#D97706", className: "bg-amber-accent text-white" },
  { name: "Ink", hex: "#0B1F1D", className: "bg-ink text-white" },
  { name: "Foreground", hex: "#1E2E2C", className: "bg-foreground text-white" },
  { name: "Muted", hex: "#5F6F6D", className: "bg-muted text-white" },
  { name: "Background", hex: "#F5F8F7", className: "bg-background text-ink border border-border" },
  { name: "Card", hex: "#FFFFFF", className: "bg-card text-ink border border-border" },
  { name: "Border", hex: "#DDE7E4", className: "bg-border text-ink" },
];

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 py-8 lg:px-6 lg:py-12 space-y-12">
        {/* Page Title */}
        <section className="space-y-2 border-b border-border pb-6">
          <h6 className="text-[12px] leading-[18px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
            Design System
          </h6>
          <h1 className="text-[28px] leading-[36px] font-bold tracking-[-0.02em] text-ink">
            DiffDarpan Style Guide
          </h1>
          <p className="text-[16px] leading-[26px] text-muted-foreground max-w-2xl">
            Light-mode, border-first developer tool design system using Deep Teal,
            Ink, and Inter + ui-monospace typography.
          </p>
        </section>

        {/* 1. Colors */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Colors
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-xl bg-card border border-border overflow-hidden"
              >
                <div className={`h-16 w-full ${swatch.className}`} />
                <div className="p-3 space-y-0.5">
                  <p className="text-[14px] font-semibold text-ink">{swatch.name}</p>
                  <p className="text-[12px] font-mono text-muted-foreground">{swatch.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Badges */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Badges
          </h2>
          <div className="rounded-xl bg-card border border-border p-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
              <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
              Error
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-bg text-warning border border-warning-border text-[12px] font-medium">
              <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.8} />
              Warning
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-info-bg text-info border border-info-border text-[12px] font-medium">
              <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
              Suggestion
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-bg text-success border border-success-border text-[12px] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
              Completed
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-neutral-bg text-neutral border border-border font-mono text-[12px] font-medium">
              react-hooks/missing-dep
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-bg text-primary border border-primary-200 text-[12px] font-medium">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.8} />
              AI-explained
            </span>
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-neutral-bg text-ink border border-border text-[12px] font-medium tabular-nums">
              3
            </span>
            <span
              aria-label="Needs attention"
              className="inline-block w-2 h-2 rounded-full bg-amber-accent"
            />
          </div>
        </section>

        {/* 3. Buttons */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Buttons
          </h2>
          <div className="rounded-xl bg-card border border-border p-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-white hover:bg-primary-hover active:scale-[0.98] text-[14px] font-semibold transition-colors"
            >
              <GitPullRequest className="w-5 h-5" strokeWidth={1.8} />
              Install on GitHub
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary text-white opacity-50 cursor-not-allowed text-[14px] font-semibold"
            >
              Save Settings
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-ink hover:bg-background active:scale-[0.98] text-[14px] font-semibold transition-colors"
            >
              See a Sample Review
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 h-9 px-3 rounded-lg bg-transparent text-primary hover:bg-accent-bg active:scale-[0.98] text-[14px] font-semibold transition-colors"
            >
              Dismiss Finding
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-destructive text-white hover:opacity-90 active:scale-[0.98] text-[14px] font-semibold transition-colors"
            >
              Delete Workspace
            </button>
            <button
              type="button"
              aria-label="Row actions"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-card border border-border text-ink hover:bg-background transition-colors"
            >
              <MoreHorizontal className="w-5 h-5" strokeWidth={1.8} />
            </button>
          </div>
        </section>

        {/* 4. Cards */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* KPI Card */}
            <article className="bg-card border border-border rounded-xl p-6 flex flex-col gap-2">
              <header className="flex items-center justify-between gap-2">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  Reviews This Month
                </h3>
                <GitPullRequest className="w-4 h-4 text-muted-foreground" strokeWidth={1.8} />
              </header>
              <div>
                <p className="text-[24px] leading-[32px] font-bold text-ink tabular-nums">128</p>
                <p className="text-[12px] text-muted-foreground">14 repositories active</p>
              </div>
            </article>

            {/* Interactive Card */}
            <a
              href="#sample-review"
              className="bg-card border border-border hover:border-primary rounded-xl p-6 flex flex-col gap-2 transition-colors"
            >
              <header className="flex items-center justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-ink">
                  PR #42: Add user profile page
                </h3>
                <ArrowUpRight className="w-4 h-4 text-primary" strokeWidth={1.8} />
              </header>
              <p className="text-[14px] text-muted-foreground">
                sample-org/sample-react-app · 3 findings
              </p>
            </a>
          </div>

          {/* Finding Action Card */}
          <article className="bg-card border border-border rounded-xl p-6 flex flex-col gap-4">
            <header className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
                  <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                  Error
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-neutral-bg text-neutral border border-border font-mono text-[12px] font-medium">
                  react-hooks/missing-dep
                </span>
              </div>
              <span className="font-mono text-[13px] text-muted-foreground">
                src/components/UserProfile.tsx:42
              </span>
            </header>
            <div className="space-y-2">
              <h3 className="text-[16px] font-semibold text-ink">
                useEffect is missing dependency &apos;userId&apos;
              </h3>
              <p className="text-[14px] leading-[22px] text-foreground">
                Reading userId inside useEffect without listing it in the dependency
                array causes stale profile data when switching users.
              </p>
              <pre className="bg-background border border-border rounded-lg p-3 font-mono text-[13px] leading-[20px] text-foreground overflow-x-auto">
                <code>{`useEffect(() => {\n  fetchUserProfile(userId).then(setProfile);\n}, [userId]);`}</code>
              </pre>
            </div>
            <footer className="flex flex-wrap items-center gap-3 pt-2 border-t border-border">
              <button
                type="button"
                className="inline-flex items-center justify-center h-9 px-3 rounded-lg bg-card border border-border text-ink hover:bg-background text-[14px] font-semibold transition-colors"
              >
                Copy Minimal Fix
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center h-9 px-3 rounded-lg bg-transparent text-primary hover:bg-accent-bg text-[14px] font-semibold transition-colors"
              >
                Dismiss Finding
              </button>
            </footer>
          </article>
        </section>

        {/* 5. Input Fields */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Input Fields
          </h2>
          <div className="rounded-xl bg-card border border-border p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">Repository name</span>
              <input
                type="text"
                placeholder="sample-org/sample-react-app"
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
              <span className="text-[12px] text-muted-foreground mt-1">
                Use owner/repo format from GitHub.
              </span>
            </label>

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">Search pull requests</span>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 pointer-events-none" strokeWidth={1.8} />
                <input
                  type="search"
                  placeholder="Search PR #42, file, or rule..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
              </div>
            </label>
          </div>
        </section>

        {/* 6. Tables */}
        <section className="space-y-4">
          <h2 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
            Tables
          </h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead className="bg-background border-b border-border">
                <tr className="h-10">
                  <th scope="col" className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                    Rule
                  </th>
                  <th scope="col" className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                    Category
                  </th>
                  <th scope="col" className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                    Severity
                  </th>
                  <th scope="col" className="px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground text-right">
                    Findings
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="h-12 hover:bg-background transition-colors">
                  <td className="px-4 font-mono text-[13px] font-medium text-ink">
                    react-hooks/missing-dep
                  </td>
                  <td className="px-4 text-[14px] text-foreground">Hooks</td>
                  <td className="px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive-bg text-destructive border border-destructive-border text-[12px] font-medium">
                      <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                      Error
                    </span>
                  </td>
                  <td className="px-4 text-[14px] text-ink text-right tabular-nums">14</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
