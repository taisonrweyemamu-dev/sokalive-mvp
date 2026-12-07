import { MOCK_MATCHES } from "../data/mockMatches";

export async function fetchMatches({ leagueId = "ALL", status = "ALL", search = "" } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = search.trim().toLowerCase();

      const results = MOCK_MATCHES.filter((match) => {
        if (leagueId !== "ALL" && match.leagueId !== leagueId) return false;
        if (status !== "ALL" && match.status !== status) return false;
        if (q) {
          const matchesHome = match.homeTeam.toLowerCase().includes(q);
          const matchesAway = match.awayTeam.toLowerCase().includes(q);
          if (!matchesHome && !matchesAway) return false;
        }
        return true;
      });

      resolve(results);
    }, 120);
  });
}