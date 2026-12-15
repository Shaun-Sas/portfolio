import { NextRequest, NextResponse } from "next/server";
import { isPlaceholderUsername, profile } from "@/config/profile";
import { getFallbackLeetCodeData } from "@/lib/fallback-data";
import type {
  LeetCodeHeatmapDay,
  LeetCodeRecentSubmission,
  LeetCodeTelemetry,
} from "@/lib/types";

const LEETCODE_GRAPHQL_QUERY = `
  query getUserPortfolioTelemetry($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        reputation
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      topPercentage
    }
    recentAcSubmissionList(username: $username, limit: 6) {
      title
      titleSlug
      timestamp
      lang
    }
  }
`;

interface CountEntry {
  difficulty: string;
  count: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount?: CountEntry[];
    matchedUser?: {
      username: string;
      profile?: {
        ranking?: number;
        reputation?: number;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: CountEntry[];
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
    } | null;
    userContestRanking?: {
      attendedContestsCount?: number;
      rating?: number;
      topPercentage?: number;
    } | null;
    recentAcSubmissionList?: LeetCodeRecentSubmission[] | null;
  };
}

function buildHeatmapFromCalendar(calendarJson?: string): LeetCodeHeatmapDay[] {
  const countsByDate = new Map<string, number>();

  if (calendarJson) {
    try {
      const parsed: Record<string, number> = JSON.parse(calendarJson);
      for (const [unixSec, count] of Object.entries(parsed)) {
        const d = new Date(Number(unixSec) * 1000);
        if (!Number.isNaN(d.getTime())) {
          const key = d.toISOString().slice(0, 10);
          countsByDate.set(key, (countsByDate.get(key) || 0) + Number(count));
        }
      }
    } catch {
      // Ignore malformed calendar JSON
    }
  }

  const days: LeetCodeHeatmapDay[] = [];
  const totalDays = 112; // 16 weeks x 7 days
  const today = new Date();
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = countsByDate.get(key) || 0;
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
    days.push({ date: key, count, level });
  }
  return days;
}

export async function GET(request: NextRequest) {
  const queryUser = request.nextUrl.searchParams.get("username")?.trim();
  const username = queryUser || profile.leetcodeUsername;

  if (!/^[a-zA-Z0-9_-]+$/.test(username) || isPlaceholderUsername(username)) {
    return NextResponse.json(getFallbackLeetCodeData(username, "demo"), {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  }

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com/",
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioTelemetry/1.0)",
      },
      body: JSON.stringify({
        query: LEETCODE_GRAPHQL_QUERY,
        variables: { username },
      }),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json(
        getFallbackLeetCodeData(
          username,
          "fallback",
          `LeetCode GraphQL returned ${res.status}. Showing fallback telemetry.`
        ),
        {
          headers: {
            "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
          },
        }
      );
    }

    const json: LeetCodeGraphQLResponse = await res.json();
    const user = json.data?.matchedUser;

    if (!user) {
      return NextResponse.json(
        getFallbackLeetCodeData(
          username,
          "fallback",
          `LeetCode user "${username}" was not found.`
        ),
        {
          headers: {
            "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
          },
        }
      );
    }

    const allMap = new Map<string, number>();
    for (const entry of json.data?.allQuestionsCount || []) {
      allMap.set(entry.difficulty, entry.count);
    }

    const solvedMap = new Map<string, number>();
    for (const entry of user.submitStatsGlobal?.acSubmissionNum || []) {
      solvedMap.set(entry.difficulty, entry.count);
    }

    const contest = json.data?.userContestRanking;

    const payload: LeetCodeTelemetry = {
      source: "live",
      username: user.username,
      profileUrl: `https://leetcode.com/u/${user.username}`,
      ranking: user.profile?.ranking ?? null,
      reputation: user.profile?.reputation ?? 0,
      totalSolved: solvedMap.get("All") ?? 0,
      totalQuestions: allMap.get("All") ?? 3400,
      easySolved: solvedMap.get("Easy") ?? 0,
      easyTotal: allMap.get("Easy") ?? 850,
      mediumSolved: solvedMap.get("Medium") ?? 0,
      mediumTotal: allMap.get("Medium") ?? 1750,
      hardSolved: solvedMap.get("Hard") ?? 0,
      hardTotal: allMap.get("Hard") ?? 800,
      contestRating: contest?.rating ? Math.round(contest.rating) : null,
      contestTopPercentage: contest?.topPercentage
        ? Number(contest.topPercentage.toFixed(1))
        : null,
      contestAttended: contest?.attendedContestsCount ?? 0,
      streakDays: user.userCalendar?.streak ?? 0,
      activeDays: user.userCalendar?.totalActiveDays ?? 0,
      heatmap: buildHeatmapFromCalendar(user.userCalendar?.submissionCalendar),
      recentAccepted: (json.data?.recentAcSubmissionList || []).slice(0, 5),
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      getFallbackLeetCodeData(
        username,
        "fallback",
        "Unable to reach LeetCode API right now. Showing cached showcase telemetry."
      ),
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  }
}
