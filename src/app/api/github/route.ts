import { NextRequest, NextResponse } from "next/server";
import { isPlaceholderUsername, profile } from "@/config/profile";
import { getFallbackGitHubData, LANGUAGE_COLORS } from "@/lib/fallback-data";
import type {
  GitHubLanguageStat,
  GitHubRepoSummary,
  GitHubTelemetry,
} from "@/lib/types";

interface GitHubApiUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

export async function GET(request: NextRequest) {
  const queryUser = request.nextUrl.searchParams.get("username")?.trim();
  const username = queryUser || profile.githubUsername;

  // Validate username characters to prevent path injection
  if (!/^[a-zA-Z0-9-]+$/.test(username) || isPlaceholderUsername(username)) {
    return NextResponse.json(getFallbackGitHubData(username, "demo"), {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "pixel-gallery-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!userRes.ok) {
      const reason =
        userRes.status === 404
          ? `GitHub user "${username}" was not found.`
          : `GitHub API returned ${userRes.status} (rate limit or temporary error).`;
      return NextResponse.json(
        getFallbackGitHubData(username, "fallback", reason),
        {
          headers: {
            "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
          },
        }
      );
    }

    const user: GitHubApiUser = await userRes.json();
    const rawRepos: GitHubApiRepo[] = reposRes.ok ? await reposRes.json() : [];

    const ownRepos = rawRepos.filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        r.name.toLowerCase() !== username.toLowerCase()
    );
    const totalStars = ownRepos.reduce((acc, r) => acc + r.stargazers_count, 0);
    const totalForks = ownRepos.reduce((acc, r) => acc + r.forks_count, 0);

    // Language breakdown across non-fork repos
    const langCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }
    const totalWithLang = Array.from(langCounts.values()).reduce(
      (a, b) => a + b,
      0
    );
    const languages: GitHubLanguageStat[] = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percentage:
          totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
        color: LANGUAGE_COLORS[name] || "#71717A",
      }));

    // Rank top repos by stars first, then recency
    const topRepos: GitHubRepoSummary[] = [...ownRepos]
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return (
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
        );
      })
      .slice(0, 6)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        homepage: r.homepage,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        updatedAt: r.pushed_at || r.updated_at,
        topics: (r.topics || []).slice(0, 3),
      }));

    const payload: GitHubTelemetry = {
      source: "live",
      username: user.login,
      name: user.name || user.login,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
      totalForks,
      languages,
      topRepos,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      getFallbackGitHubData(
        username,
        "fallback",
        "Unable to reach GitHub API right now. Showing cached showcase telemetry."
      ),
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  }
}
