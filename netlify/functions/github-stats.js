import { DateTime } from "luxon";

const query = `
  query GitHubStats($search: String!) {
    search(query: $search, type: ISSUE, first: 1) {
      issueCount
    }
  }
`;

async function fetchMonth(start, end) {
  const from = start.toUTC().toISO({ suppressMilliseconds: true });
  const to = end.toUTC().toISO({ suppressMilliseconds: true });
  const range = `${from}..${to}`;
  const author = `author:${process.env.GITHUB_USERNAME}`;
  const headers = { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` };

  // GraphQL search supports PRs, but commit search uses GitHub's REST API.
  const commitsUrl = new URL("https://api.github.com/search/commits");
  commitsUrl.searchParams.set("q", `${author} author-date:${range}`);
  commitsUrl.searchParams.set("per_page", "1");

  const [prResponse, commitResponse] = await Promise.all([
    fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        variables: { search: `is:pr ${author} created:${range}` },
      }),
    }),
    fetch(commitsUrl, { headers }),
  ]);

  if (!prResponse.ok || !commitResponse.ok) {
    throw new Error(
      `GitHub search failed: PRs ${prResponse.status}, commits ${commitResponse.status}`,
    );
  }

  const prs = await prResponse.json();
  const commits = await commitResponse.json();
  const pullRequests = prs.data?.search?.issueCount;
  if (
    prs.errors ||
    commits.incomplete_results ||
    !Number.isInteger(pullRequests) ||
    !Number.isInteger(commits.total_count)
  ) {
    throw new Error("Incomplete GitHub search results");
  }

  return {
    commits: commits.total_count,
    pullRequests,
    month: start.toFormat("LLLL yyyy"),
  };
}

export const config = {
  path: "/api/github-stats",
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};

export default async (request) => {
  if (request.method !== "GET") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET" },
    });
  }

  if (new URL(request.url).search) {
    return new Response("Query parameters are not supported", { status: 400 });
  }

  const now = DateTime.now().setZone("America/Vancouver").startOf("second");
  const monthStart = now.startOf("month");

  try {
    // GitHub includes both endpoints, so only this month includes midnight.
    const [current, previous] = await Promise.all([
      fetchMonth(monthStart, now),
      fetchMonth(
        monthStart.minus({ months: 1 }),
        monthStart.minus({ seconds: 1 }),
      ),
    ]);

    return Response.json(
      { ...current, previous },
      {
        headers: {
          "Cache-Control": "public, max-age=0, must-revalidate",
          "Netlify-CDN-Cache-Control": "public, durable, max-age=300",
        },
      },
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to fetch GitHub statistics" },
      { status: 502 },
    );
  }
};
