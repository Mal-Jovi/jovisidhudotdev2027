import useGitHubStats from "../hooks/useGitHubStats.js";
import "../css/gitHubStats.css";

const GitHubStats = () => {
  const { stats, loading, error } = useGitHubStats();

  if (loading) {
    return (
      <div className="github-stats">
        <p className="github-stats-loading" role="status">LOADING</p>
      </div>
    );
  }

  if (error || !stats) {
    return <p> GitHub activity currently unavailable :(</p>;
  }

  return (
    <section aria-label="GitHub activity" className="github-stats page-fade-in">
      <MonthStats stats={stats} />
      {stats.previous && <MonthStats stats={stats.previous} />}
    </section>
  );
};

function MonthStats({ stats }) {
  return (
    <div className="github-month">
      <h2 className="github-stats-heading">{stats.month}</h2>

      <dl className="github-stats-list">
        <div className="github-stat">
          <dt>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="3.5" />
              <path d="M1 8h3.5M11.5 8H15" />
            </svg>
            Commits
          </dt>
          <dd>{stats.commits.toLocaleString()}</dd>
        </div>
        <div className="github-stat">
          <dt>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="3" cy="3" r="1.5" />
              <circle cx="3" cy="13" r="1.5" />
              <circle cx="13" cy="13" r="1.5" />
              <path d="M3 4.5v7M13 11.5V6a3 3 0 0 0-3-3H8m2-2L8 3l2 2" />
            </svg>
            PRs
          </dt>
          <dd>{stats.pullRequests.toLocaleString()}</dd>
        </div>
      </dl>
    </div>
  );
}

export default GitHubStats;
