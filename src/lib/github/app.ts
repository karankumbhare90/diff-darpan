import { createAppAuth } from "@octokit/auth-app";
import { Octokit } from "@octokit/rest";
import { siteConfig } from "@/lib/config";
import type { CheckConclusion } from "@/lib/review/types";

export function normalizePrivateKey(rawKey: string | undefined): string {
  if (!rawKey) return "";
  return rawKey.replace(/\\n/g, "\n").trim();
}

export function getInstallationOctokit(installationId: number): Octokit {
  const appId = process.env.GITHUB_APP_ID;
  const privateKey = normalizePrivateKey(process.env.GITHUB_APP_PRIVATE_KEY);

  if (!appId || !privateKey) {
    throw new Error("Missing GITHUB_APP_ID or GITHUB_APP_PRIVATE_KEY");
  }

  return new Octokit({
    authStrategy: createAppAuth,
    auth: {
      appId,
      privateKey,
      installationId,
    },
  });
}

export async function postPullRequestReview(params: {
  octokit: Octokit;
  owner: string;
  repo: string;
  pullNumber: number;
  body: string;
}): Promise<void> {
  await params.octokit.pulls.createReview({
    owner: params.owner,
    repo: params.repo,
    pull_number: params.pullNumber,
    event: "COMMENT",
    body: params.body,
  });
}

export async function updateCheckRun(params: {
  octokit: Octokit;
  owner: string;
  repo: string;
  headSha: string;
  conclusion: CheckConclusion;
  summary: string;
}): Promise<void> {
  await params.octokit.checks.create({
    owner: params.owner,
    repo: params.repo,
    name: siteConfig.siteName,
    head_sha: params.headSha,
    status: "completed",
    conclusion: params.conclusion,
    output: {
      title: `${siteConfig.siteName} Review`,
      summary: params.summary,
    },
  });
}
