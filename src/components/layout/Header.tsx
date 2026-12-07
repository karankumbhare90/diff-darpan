"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/repositories", label: "Repositories" },
  { href: "/reviews", label: "Reviews" },
  { href: "/rules", label: "Rules" },
  { href: "/analytics", label: "Analytics" },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 lg:h-16 w-full bg-card border-b border-border shadow-sm">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 lg:px-6">
        <Logo />

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Install on GitHub
          </Link>
          <button
            type="button"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-background"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen ? (
        <div className="lg:hidden bg-card border-b border-border shadow-lg px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="flex h-11 items-center rounded-lg px-3 text-[14px] font-medium text-foreground hover:bg-background hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/sign-in"
            onClick={() => setDrawerOpen(false)}
            className="mt-2 flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            Install on GitHub
          </Link>
        </div>
      ) : null}
    </header>
  );
}
