export function filterAndGroupMatches({ matches, leagues, statusFilter, selectedLeague, searchQuery }) {
  const allowedIds = new Set(leagues.map((l) => l.id));
  const query = searchQuery.trim().toLowerCase();

  const filtered = matches.filter((match) => {
    if (!allowedIds.has(match.leagueId)) return false;
    if (selectedLeague !== "ALL" && match.leagueId !== selectedLeague) return false;
    if (statusFilter !== "ALL" && match.status !== statusFilter) return false;

    if (query) {
      const homeMatch = match.homeTeam.toLowerCase().includes(query);
      const awayMatch = match.awayTeam.toLowerCase().includes(query);
      if (!homeMatch && !awayMatch) return false;
    }

    return true;
  });

  const sortedLeagues = [...leagues].sort((a, b) => a.priority - b.priority);

  return sortedLeagues
    .map((league) => ({
      league,
      matches: filtered.filter((m) => m.leagueId === league.id),
    }))
    .filter((group) => group.matches.length > 0);
}