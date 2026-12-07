import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-[1200px] px-4 py-12 lg:px-6 lg:py-16">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-[24px] leading-[32px] lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-ink">
              Catch React bugs before a human reviewer has to.
            </h1>
            <p className="text-[16px] leading-[26px] text-foreground">
              Install DiffDarpan on a repository and every pull request gets a
              focused React, TypeScript, and accessibility review — each finding
              with a line, a reason, and a minimal fix.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/sign-in"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                Install on GitHub
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-card border border-border px-5 text-[14px] font-semibold text-ink hover:bg-background transition-colors"
              >
                Open Dashboard
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
