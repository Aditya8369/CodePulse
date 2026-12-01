import {
  type DeveloperBadgeData,
  generateBadgeSvg,
  generateFallbackSvg,
} from "@/lib/badge/badge-svg";

// ==========================================
// Data Fetcher
// ==========================================

async function fetchDeveloperData(username: string): Promise<DeveloperBadgeData | null> {
  const githubToken = process.env.GITHUB_TOKEN || "";
  const backendBase = process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL;

  // 1. Try fetching from NestJS backend if available
  if (backendBase) {
    try {
      const backendUrl = `${backendBase.replace(/\/$/, "")}/github/developer?username=${encodeURIComponent(username)}`;
      const res = await fetch(backendUrl, {
        headers: githubToken ? { Authorization: `Bearer ${githubToken}` } : {},
        signal: AbortSignal.timeout(5000),
      });

      if (res.ok) {
        const payload = await res.json();
        const data = payload && payload.data ? payload.data : payload;
        if (data && data.username) {
          const score = typeof data.score === "number" ? data.score : 50;
          let tier: DeveloperBadgeData["tier"] = "GOLD";
          if (score >= 90) tier = "LEGENDARY";
          else if (score >= 75) tier = "DIAMOND";
          else if (score >= 50) tier = "GOLD";
          else if (score >= 25) tier = "SILVER";
          else tier = "BRONZE";

          return {
            username: data.username,
            name: data.name || data.username,
            score,
            rankTitle: data.globalRank?.title || "Top Contributor",
            personaTitle: data.persona?.title || "Active Developer",
            tier,
            totalCommits: data.stats?.totalCommits || 0,
            totalStars: data.stats?.totalStars || 0,
            totalPRs: data.stats?.totalPRs || 0,
            streak: data.stats?.streak || 0,
          };
        }
      }
    } catch {
      // Fallback to GitHub API direct fetch
    }
  }

  // 2. Fetch directly from GitHub API
  try {
    const fetchOptions: RequestInit = {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
      },
      next: { revalidate: 3600 },
    };

    const userRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      fetchOptions
    );

    if (!userRes.ok) {
      return null;
    }

    const userData = await userRes.json();

    // Fetch repositories for total stars and repo metrics
    let totalStars = 0;
    try {
      const reposRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
        fetchOptions
      );
      if (reposRes.ok) {
        const repos = await reposRes.json();
        if (Array.isArray(repos)) {
          totalStars = repos.reduce((acc: number, r: any) => acc + (r.stargazers_count || 0), 0);
        }
      }
    } catch {}

    // Fetch PR count
    let totalPRs = 0;
    try {
      const prsRes = await fetch(
        `https://api.github.com/search/issues?q=type:pr+author:${encodeURIComponent(username)}`,
        fetchOptions
      );
      if (prsRes.ok) {
        const prsData = await prsRes.json();
        totalPRs = prsData.total_count || 0;
      }
    } catch {}

    // Fetch commits count
    let totalCommits = 0;
    try {
      const commitsRes = await fetch(
        `https://api.github.com/search/commits?q=author:${encodeURIComponent(username)}`,
        {
          ...fetchOptions,
          headers: {
            Accept: "application/vnd.github.cloak-preview",
            ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
          },
        }
      );
      if (commitsRes.ok) {
        const commitsData = await commitsRes.json();
        totalCommits = commitsData.total_count || 0;
      }
    } catch {}

    // Fetch streak estimate
    let streak = 0;
    try {
      const streakRes = await fetch(
        `https://github-contributions-api.deno.dev/${encodeURIComponent(username)}.json`,
        { signal: AbortSignal.timeout(3000) }
      );
      if (streakRes.ok) {
        const streakData = await streakRes.json();
        const days = (streakData.contributions || []).flat();
        let currentStreak = 0;
        const today = new Date().toISOString().split("T")[0];
        let todayIdx = days.findIndex((d: any) => d.date === today);
        if (todayIdx === -1) todayIdx = days.length - 1;

        if (todayIdx >= 0 && days[todayIdx]?.contributionCount === 0) todayIdx--;

        if (todayIdx >= 0 && days[todayIdx]?.contributionCount > 0) {
          for (let i = todayIdx; i >= 0; i--) {
            if (days[i].contributionCount > 0) currentStreak++;
            else break;
          }
        }
        streak = currentStreak;
      }
    } catch {}

    // Compute developer pulse score & persona
    const score = Math.min(
      100,
      Math.round(
        totalCommits * 0.01 +
          totalPRs * 0.5 +
          totalStars * 1 +
          (userData.followers || 0) * 0.5
      )
    );

    let personaTitle = "Weekend Warrior";
    if (score > 80) personaTitle = "Open Source Hero";
    else if (score > 50) personaTitle = "Consistent Coder";
    else if (score > 25) personaTitle = "Rising Contributor";

    let rankTitle = "Top 50% Worldwide";
    let tier: DeveloperBadgeData["tier"] = "BRONZE";

    if (score >= 90) {
      rankTitle = "Top 0.1% Worldwide";
      tier = "LEGENDARY";
    } else if (score >= 75) {
      rankTitle = "Top 1% Worldwide";
      tier = "DIAMOND";
    } else if (score >= 60) {
      rankTitle = "Top 5% Worldwide";
      tier = "GOLD";
    } else if (score >= 40) {
      rankTitle = "Top 15% Worldwide";
      tier = "SILVER";
    }

    return {
      username: userData.login,
      name: userData.name || userData.login,
      score,
      rankTitle,
      personaTitle,
      tier,
      totalCommits,
      totalStars,
      totalPRs,
      streak,
    };
  } catch (error) {
    console.error("Error fetching developer badge stats:", error);
    return null;
  }
}

// ==========================================
// Route Handler
// ==========================================

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username || "").trim();

  // If username is empty or invalid, return fallback badge
  if (!decodedUsername) {
    const fallbackSvg = generateFallbackSvg("unknown");
    return new Response(fallbackSvg, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=600",
        "Vary": "Accept-Encoding",
      },
    });
  }

  const { searchParams } = new URL(request.url);
  const theme = searchParams.get("theme") || "dark";

  const devData = await fetchDeveloperData(decodedUsername);

  // If user is not found, return elegant fallback SVG badge
  if (!devData) {
    const fallbackSvg = generateFallbackSvg(decodedUsername);
    return new Response(fallbackSvg, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=600",
        "Vary": "Accept-Encoding",
      },
    });
  }

  // Generate dynamic dark-themed SVG badge
  const svgBadge = generateBadgeSvg(devData, theme);

  return new Response(svgBadge, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=7200",
      "Vary": "Accept-Encoding",
    },
  });
}
