import { cacheLife } from "next/cache";

export const GITHUB_USERNAME = "Amanhost";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivity {
  publicRepos: number;
  totalLastYear: number;
  days: ContributionDay[];
}

interface ContributionsResponse {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
}

interface UserResponse {
  public_repos?: number;
}

const request = async <T>(url: string): Promise<T | null> => {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": "aman-portfolio" },
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
};

/**
 * Public GitHub profile numbers plus the last year of contributions.
 * Cached for a day; returns null when GitHub is unreachable so the UI can fall back.
 */
export async function getGitHubActivity(): Promise<GitHubActivity | null> {
  "use cache";
  cacheLife("days");

  const [contributions, user] = await Promise.all([
    request<ContributionsResponse>(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
    ),
    request<UserResponse>(`https://api.github.com/users/${GITHUB_USERNAME}`),
  ]);

  if (!contributions?.contributions?.length) return null;

  return {
    publicRepos: user?.public_repos ?? 0,
    totalLastYear: contributions.total?.lastYear ?? 0,
    days: contributions.contributions,
  };
}
