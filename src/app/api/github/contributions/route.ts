import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const yearParam = req.nextUrl.searchParams.get("year");
  const year = yearParam && /^\d{4}$/.test(yearParam) ? Number(yearParam) : new Date().getFullYear();

  const token =
    (session as { githubAccessToken?: string; accessToken?: string } | null)?.githubAccessToken ??
    (session as { accessToken?: string } | null)?.accessToken;

  if (!token) {
    return NextResponse.json({ weeks: [], totalContributions: 0 });
  }

  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `query($from: DateTime!, $to: DateTime!) {
          viewer {
            contributionsCollection(from: $from, to: $to) {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }`,
        variables: { from, to },
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json({ weeks: [], totalContributions: 0 });
    }

    const json = await res.json();
    const cal = json?.data?.viewer?.contributionsCollection?.contributionCalendar;
    return NextResponse.json({
      weeks: cal?.weeks ?? [],
      totalContributions: cal?.totalContributions ?? 0,
    });
  } catch {
    return NextResponse.json({ weeks: [], totalContributions: 0 });
  }
}
