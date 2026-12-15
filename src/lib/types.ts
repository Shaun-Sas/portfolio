export type DataSourceMode = "live" | "demo" | "fallback";

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  topics: string[];
}

export interface GitHubLanguageStat {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface GitHubTelemetry {
  source: DataSourceMode;
  username: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  languages: GitHubLanguageStat[];
  topRepos: GitHubRepoSummary[];
  fetchedAt: string;
  notice?: string;
}

export interface LeetCodeRecentSubmission {
  title: string;
  titleSlug: string;
  timestamp: string;
  lang: string;
}

export interface LeetCodeHeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface LeetCodeTelemetry {
  source: DataSourceMode;
  username: string;
  profileUrl: string;
  ranking: number | null;
  reputation: number;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  contestRating: number | null;
  contestTopPercentage: number | null;
  contestAttended: number;
  streakDays: number;
  activeDays: number;
  heatmap: LeetCodeHeatmapDay[];
  recentAccepted: LeetCodeRecentSubmission[];
  fetchedAt: string;
  notice?: string;
}
