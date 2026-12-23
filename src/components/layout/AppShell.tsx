"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  FolderGit2,
  GitPullRequest,
  ShieldCheck,
  BarChart3,
  Settings,
  Search,
  MoreHorizontal,
  LogOut,
} from "lucide-react";
import { Logo } from "./Logo";
import { NotificationBell } from "./NotificationBell";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";

const SIDEBAR_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/repositories", label: "Repositories", icon: FolderGit2 },
  { href: "/reviews", label: "Reviews", icon: GitPullRequest },
  { href: "/rules", label: "Rules", icon: ShieldCheck },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

const MOBILE_NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/repositories", label: "Repos", icon: FolderGit2 },
  { href: "/reviews", label: "Reviews", icon: GitPullRequest },
  { href: "/rules", label: "Rules", icon: ShieldCheck },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

function getPageTitle(pathname: string): string {
  const match = SIDEBAR_ITEMS.find((item) => pathname.startsWith(item.href));
  return match ? match.label : "Dashboard";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const title = getPageTitle(pathname);
  const { data: session } = useSession();
  const [searchText, setSearchText] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const lastNavRef = useRef(0);

  const trimmedQuery = searchText.trim().toLowerCase();
  const matchingPages = trimmedQuery
    ? SIDEBAR_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(trimmedQuery)
      )
    : [];
  const matchingRules = trimmedQuery
    ? MVP_RULES.filter(
        (r) =>
          r.id.toLowerCase().includes(trimmedQuery) ||
          r.category.toLowerCase().includes(trimmedQuery)
      ).slice(0, 4)
    : [];

  useEffect(() => {
    const trimmed = searchText.trim();
    const targetBase =
      pathname.startsWith("/reviews") || pathname.startsWith("/rules")
        ? pathname
        : "/repositories";

    const timer = setTimeout(() => {
      const now = Date.now();
      if (now - lastNavRef.current < 250) return;
      lastNavRef.current = now;

      if (trimmed) {
        router.replace(`${targetBase}?q=${encodeURIComponent(trimmed)}`);
      } else if (
        pathname.startsWith("/repositories") ||
        pathname.startsWith("/reviews") ||
        pathname.startsWith("/rules")
      ) {
        router.replace(pathname);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText, pathname, router]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    const targetBase =
      pathname.startsWith("/reviews") || pathname.startsWith("/rules")
        ? pathname
        : "/repositories";
    router.push(q ? `${targetBase}?q=${encodeURIComponent(q)}` : targetBase);
  };

  const userName = session?.user?.name ?? "User";
  const userInitials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Desktop Sidebar (224px) */}
      <aside className="hidden lg:flex lg:w-56 lg:flex-col lg:fixed lg:inset-y-0 bg-card border-r border-border">
        <div className="h-16 flex items-center px-5 border-b border-border">
          <Logo href="/dashboard" />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Sidebar">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 h-10 px-3 rounded-lg text-[14px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-accent text-primary font-semibold"
                    : "text-foreground font-medium hover:bg-background"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-56 pb-16 lg:pb-0">
        {/* Sticky Topbar (64px) */}
        <header className="sticky top-0 z-30 h-16 bg-card border-b border-border shadow-sm px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="lg:hidden">
              <Logo href="/dashboard" />
            </div>
            <h2 className="hidden lg:block text-[22px] leading-[30px] font-semibold tracking-[-0.01em] text-ink">
              {title}
            </h2>
          </div>

          <div className="hidden md:block relative flex-1 max-w-md">
            <form
              onSubmit={(e) => {
                setSearchOpen(false);
                handleSearchSubmit(e);
              }}
              className="flex items-center gap-2 h-10 px-3 rounded-lg border border-border bg-background text-muted-foreground focus-within:border-primary"
            >
              <Search className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <input
                type="search"
                value={searchText}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search repositories, reviews, or rules..."
                className="w-full bg-transparent text-[14px] text-foreground placeholder:text-faint focus:outline-none"
              />
            </form>

            {searchOpen && trimmedQuery ? (
              <div className="absolute left-0 right-0 top-12 z-50 rounded-xl bg-card border border-border shadow-lg p-2 space-y-1">
                {matchingPages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] text-ink hover:bg-background"
                  >
                    <span className="font-medium">{page.label}</span>
                    <span className="text-[11px] text-muted-foreground">Page</span>
                  </Link>
                ))}
                {matchingRules.map((rule) => (
                  <Link
                    key={rule.id}
                    href={`/rules?q=${encodeURIComponent(rule.id)}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] text-ink hover:bg-background"
                  >
                    <span className="font-mono text-primary">{rule.id}</span>
                    <span className="text-[11px] text-muted-foreground capitalize">
                      Rule · {rule.category}
                    </span>
                  </Link>
                ))}
                <Link
                  href={`/repositories?q=${encodeURIComponent(searchText.trim())}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] text-foreground hover:bg-background"
                >
                  <span>Search repositories for &ldquo;{searchText.trim()}&rdquo;</span>
                  <span className="text-[11px] text-muted-foreground">Repos</span>
                </Link>
                <Link
                  href={`/reviews?q=${encodeURIComponent(searchText.trim())}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] text-foreground hover:bg-background"
                >
                  <span>Search reviews for &ldquo;{searchText.trim()}&rdquo;</span>
                  <span className="text-[11px] text-muted-foreground">Reviews</span>
                </Link>
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <NotificationBell />
            <span className="hidden sm:inline text-[13px] font-medium text-foreground">
              {userName}
            </span>
            {session?.user?.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={session.user.image}
                alt={userName}
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-full border border-border object-cover"
              />
            ) : (
              <div
                className="h-8 w-8 rounded-full bg-accent text-primary flex items-center justify-center text-[13px] font-semibold border border-border"
                title={session?.user?.email ?? userName}
              >
                {userInitials || "U"}
              </div>
            )}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/sign-in" })}
              aria-label="Sign out"
              title="Sign out"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-ink hover:bg-background transition-colors"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0 w-full max-w-[1200px] mx-auto p-4 lg:p-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav (< 1024px) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-card border-t border-border flex items-center justify-around px-2"
        aria-label="Mobile navigation"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] px-2 rounded-lg text-[11px] font-medium ${
                isActive ? "text-primary font-semibold" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
              <span className="mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
