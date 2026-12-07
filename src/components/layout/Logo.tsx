import Link from "next/link";
import { GitPullRequest } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function Logo({ href = "/" }: { href?: string }) {
  const name = siteConfig.siteName;
  const splitIndex = name.startsWith("Diff") ? 4 : Math.ceil(name.length / 2);
  const firstPart = name.slice(0, splitIndex);
  const secondPart = name.slice(splitIndex);

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-[20px] font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
    >
      <GitPullRequest className="h-5 w-5 text-primary" strokeWidth={1.8} />
      <span>
        <span className="text-ink">{firstPart}</span>
        {secondPart ? <span className="text-primary">{secondPart}</span> : null}
      </span>
    </Link>
  );
}
