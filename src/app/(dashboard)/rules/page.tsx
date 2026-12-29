import { Suspense } from "react";
import { RuleOverridesCard } from "@/components/rules/RuleOverridesCard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { MVP_RULES } from "@/lib/review/rules/mvp-rules";
import { RulesClient, type RuleViewItem } from "@/components/rules/RulesClient";

const FIXTURES: Record<string, { failing: string; clean: string }> = {
  "security/no-dangerously-set-inner-html": {
    failing: `<div dangerouslySetInnerHTML={{ __html: userInput }} />`,
    clean: `<div>{userInput}</div>`,
  },
  "security/no-target-blank-without-rel": {
    failing: `<a href="https://example.com" target="_blank">Open</a>`,
    clean: `<a href="https://example.com" target="_blank" rel="noreferrer">Open</a>`,
  },
  "a11y/img-alt": {
    failing: `<img src="/avatar.png" />`,
    clean: `<img src="/avatar.png" alt="User avatar" />`,
  },
  "ts/no-explicit-any": {
    failing: `const payload: any = response.data;`,
    clean: `const payload: unknown = response.data;`,
  },
  "react/no-console-in-component": {
    failing: `console.log("debug", props);`,
    clean: `// Debug logs removed before merge`,
  },
};

async function RulesContent() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as { accessToken?: string } | null)?.accessToken;

  let repositories: string[] = [];
  if (accessToken) {
    try {
      const res = await fetch(
        "https://api.github.com/user/repos?sort=updated&per_page=10",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
          },
          next: { revalidate: 60 },
        }
      );
      if (res.ok) {
        const data = (await res.json()) as Array<{ full_name: string }>;
        repositories = data.map((r) => r.full_name);
      }
    } catch {
      repositories = [];
    }
  }

  const rules: RuleViewItem[] = MVP_RULES.map((r) => ({
    id: r.id,
    category: r.category,
    defaultSeverity: r.defaultSeverity,
    description: r.description,
    failingFixture: FIXTURES[r.id]?.failing ?? "// Failing example",
    cleanFixture: FIXTURES[r.id]?.clean ?? "// Clean example",
  }));

  return (
    <div className="space-y-6">
      <RulesClient rules={rules} repositories={repositories} />
      <RuleOverridesCard repos={repositories} />
    </div>
  );
}

export default function RulesPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-64 rounded-xl bg-card border border-border" />
          <div className="h-72 rounded-xl bg-card border border-border" />
        </div>
      }
    >
      <RulesContent />
    </Suspense>
  );
}
