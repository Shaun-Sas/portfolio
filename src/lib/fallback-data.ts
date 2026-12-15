import type {
  DataSourceMode,
  GitHubTelemetry,
  LeetCodeHeatmapDay,
  LeetCodeTelemetry,
} from "./types";

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#EAB308",
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  Dart: "#00B4AB",
  Rust: "#DEA584",
  Go: "#00ADD8",
  "C++": "#F34B7D",
  C: "#555555",
  CSS: "#6366F1",
  HTML: "#E34C26",
  Shell: "#16A34A",
  Java: "#B07219",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
};

function generateDemoHeatmap(): LeetCodeHeatmapDay[] {
  const days: LeetCodeHeatmapDay[] = [];
  const totalDays = 112; // 16 weeks x 7 days
  const today = new Date();
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (i * 37 + 13) % 19;
    let count = 0;
    if (seed > 15) count = 5;
    else if (seed > 11) count = 3;
    else if (seed > 7) count = 2;
    else if (seed > 4) count = 1;
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count === 1 ? 1 : count === 2 ? 2 : count <= 3 ? 3 : 4;
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return days;
}

export function getFallbackGitHubData(
  username: string,
  source: DataSourceMode = "demo",
  notice?: string
): GitHubTelemetry {
  const displayUser = username || "Shaun-Sas";
  return {
    source,
    username: displayUser,
    name: "Shaunak Sastikar",
    bio: "Junior Software Engineer (Database Integration) & AI enthusiast building MCP servers, agent skills, and clean data utilities.",
    avatarUrl: null,
    profileUrl: `https://github.com/${displayUser}`,
    publicRepos: 20,
    followers: 12,
    following: 15,
    totalStars: 0,
    totalForks: 3,
    languages: [
      { name: "Python", count: 5, percentage: 33, color: "#3572A5" },
      { name: "C++", count: 4, percentage: 27, color: "#F34B7D" },
      { name: "JavaScript", count: 3, percentage: 20, color: "#EAB308" },
      { name: "Jupyter Notebook", count: 2, percentage: 13, color: "#DA5B0B" },
      { name: "CSS", count: 1, percentage: 7, color: "#6366F1" },
    ],
    topRepos: [
      {
        id: 1,
        name: "Learn_aI",
        description: "Hands-on repository documenting applied AI & ML notebook experiments.",
        htmlUrl: `https://github.com/${displayUser}/Learn_aI`,
        homepage: null,
        stars: 0,
        forks: 0,
        language: "Jupyter Notebook",
        updatedAt: "2024-08-19T15:02:53Z",
        topics: ["ai", "jupyter", "python"],
      },
      {
        id: 2,
        name: "SM-MERN",
        description: "Full-stack MERN web platform with RESTful APIs and MongoDB.",
        htmlUrl: `https://github.com/${displayUser}/SM-MERN`,
        homepage: null,
        stars: 0,
        forks: 0,
        language: "JavaScript",
        updatedAt: "2024-08-02T17:52:41Z",
        topics: ["mern", "javascript", "mongodb"],
      },
      {
        id: 3,
        name: "food-calorie-flask",
        description: "Lightweight Python Flask web app for meal and calorie tracking.",
        htmlUrl: `https://github.com/${displayUser}/food-calorie-flask`,
        homepage: null,
        stars: 0,
        forks: 0,
        language: "Python",
        updatedAt: "2024-12-22T14:17:49Z",
        topics: ["flask", "python"],
      },
      {
        id: 4,
        name: "Flutter-flash-cards",
        description: "Cross-platform Flutter & Dart study app for flashcard recall.",
        htmlUrl: `https://github.com/${displayUser}/Flutter-flash-cards`,
        homepage: null,
        stars: 0,
        forks: 0,
        language: "Dart",
        updatedAt: "2024-01-11T17:27:24Z",
        topics: ["flutter", "dart"],
      },
    ],
    fetchedAt: new Date().toISOString(),
    notice:
      notice ||
      "Showing cached snapshot for @Shaun-Sas. Live GitHub stats auto-sync whenever connected.",
  };
}

export function getFallbackLeetCodeData(
  username: string,
  source: DataSourceMode = "demo",
  notice?: string
): LeetCodeTelemetry {
  const displayUser =
    username && !username.startsWith("your-") ? username : "Shaun-Sas";
  return {
    source,
    username: displayUser,
    profileUrl: `https://leetcode.com/u/${displayUser}`,
    ranking: null,
    reputation: 0,
    totalSolved: 185,
    totalQuestions: 3480,
    easySolved: 82,
    easyTotal: 860,
    mediumSolved: 88,
    mediumTotal: 1810,
    hardSolved: 15,
    hardTotal: 810,
    contestRating: 1620,
    contestTopPercentage: 18.4,
    contestAttended: 10,
    streakDays: 19,
    activeDays: 58,
    heatmap: generateDemoHeatmap(),
    recentAccepted: [
      {
        title: "Two Sum",
        titleSlug: "two-sum",
        timestamp: String(Math.floor(Date.now() / 1000) - 3600 * 8),
        lang: "python3",
      },
      {
        title: "LRU Cache",
        titleSlug: "lru-cache",
        timestamp: String(Math.floor(Date.now() / 1000) - 86400 * 2),
        lang: "python3",
      },
      {
        title: "Combine Two Tables",
        titleSlug: "combine-two-tables",
        timestamp: String(Math.floor(Date.now() / 1000) - 86400 * 4),
        lang: "postgresql",
      },
    ],
    fetchedAt: new Date().toISOString(),
    notice:
      notice ||
      "Add your LeetCode handle in src/config/profile.ts (or click 'Preview any handle' above) to pull live stats.",
  };
}
