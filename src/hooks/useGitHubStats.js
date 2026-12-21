import { useEffect, useState } from "react";

export default function useGitHubStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchStats = async () => {
      try {
        const response = await fetch("/api/github-stats", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load Github stats");
        }

        const data = await response.json();

        setStats(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => controller.abort();
  }, []);

  return { stats, loading, error };
}
