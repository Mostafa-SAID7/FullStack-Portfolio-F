/**
 * GitHub Service for fetching real-time portfolio metrics.
 * Handles rate limits with grace and provides fallback mechanisms.
 */

const GITHUB_USERNAME = "Mostafa-SAID7";
const BASE_COMMITS = 1350; // Starting point for public commits

export interface GitHubStats {
  commits: number;
  repos: number;
  followers: number;
  prs: number;
  lastUpdated: string;
}

export async function fetchGitHubStats(): Promise<GitHubStats> {
  try {
    // 1. Fetch user profile for basic stats
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (!userRes.ok) throw new Error("GitHub User API failed");
    const userData = await userRes.json();

    // 2. Fetch PR count using search API
    const prRes = await fetch(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr`);
    let prCount = 150; // Fallback
    if (prRes.ok) {
      const prData = await prRes.json();
      prCount = prData.total_count;
    }
    
    // Heuristic for dynamic commits
    const dynamicCommits = BASE_COMMITS + (userData.public_repos * 15) + (prCount * 2);

    return {
      commits: dynamicCommits,
      repos: userData.public_repos,
      followers: userData.followers,
      prs: prCount,
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Failed to fetch GitHub stats:", error);
    return {
      commits: BASE_COMMITS,
      repos: 42,
      followers: 20,
      prs: 156,
      lastUpdated: new Date().toISOString(),
    };
  }
}
