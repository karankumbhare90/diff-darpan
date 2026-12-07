import Link from "next/link";
import { GitPullRequest } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border shadow-sm">
      <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-6 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="max-w-[280px] space-y-3">
            <Logo />
            <p className="text-[14px] leading-[22px] text-muted-foreground">
              {siteConfig.siteName} catches React, TypeScript, and accessibility
              mistakes in pull requests, and explains each one with a minimal
              fix.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="DiffDarpan on GitHub"
                className="text-muted-foreground hover:text-ink transition-colors"
              >
                <GitPullRequest className="h-5 w-5" strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Product
            </h6>
            <ul className="space-y-2 text-[14px] text-muted-foreground">
              <li><Link href="/dashboard" className="hover:text-ink">Dashboard</Link></li>
              <li><Link href="/repositories" className="hover:text-ink">Repositories</Link></li>
              <li><Link href="/reviews" className="hover:text-ink">Reviews</Link></li>
              <li><Link href="/rules" className="hover:text-ink">Rules</Link></li>
              <li><Link href="/analytics" className="hover:text-ink">Analytics</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Resources
            </h6>
            <ul className="space-y-2 text-[14px] text-muted-foreground">
              <li><Link href="/rules" className="hover:text-ink">Rule Catalogue</Link></li>
              <li><Link href="/sign-in" className="hover:text-ink">Install Guide</Link></li>
              <li><Link href="/settings" className="hover:text-ink">Dry-Run Mode</Link></li>
              <li><Link href="/dashboard" className="hover:text-ink">Help</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
              Company
            </h6>
            <ul className="space-y-2 text-[14px] text-muted-foreground">
              <li><Link href="/" className="hover:text-ink">About</Link></li>
              <li><Link href="/" className="hover:text-ink">Pricing</Link></li>
              <li><Link href="/" className="hover:text-ink">Contact</Link></li>
              <li><Link href="/" className="hover:text-ink">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-[14px] text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.siteName}. Built for React teams.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-ink">Privacy</Link>
            <Link href="/" className="hover:text-ink">Terms</Link>
            <Link href="/" className="hover:text-ink">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
