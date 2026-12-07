import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/repositories", label: "Repositories" },
  { href: "/reviews", label: "Reviews" },
  { href: "/rules", label: "Rules" },
  { href: "/analytics", label: "Analytics" },
];

export function Header() {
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
            aria-label="Search"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-background"
          >
            <Search className="h-5 w-5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Open menu"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-background"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
}
