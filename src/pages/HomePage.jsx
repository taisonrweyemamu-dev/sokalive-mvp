import { useCallback, useEffect, useMemo, useState } from "react";
import { ALLOWED_LEAGUES } from "../data/allowedLeagues";
import { fetchMatches } from "../services/matchService";
import { getSavedSession, loginStaff, logoutStaff } from "../services/authService";
import { useLivePolling } from "../hooks/useLivePolling";
import Navbar from "../components/Navbar";
import LeagueSidebar from "../components/LeagueSidebar";
import FilterBar from "../components/FilterBar";
import LeagueGroup from "../components/LeagueGroup";
import EmptyState from "../components/EmptyState";
import MatchDetailsModal from "./MatchDetailsModal";
import LoginModal from "../components/LoginModal";
import StaffPanelModal from "../components/StaffPanelModal";

export default function HomePage() {
  const [matches, setMatches] = useState([]);
  const [liveCount, setLiveCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedLeague, setSelectedLeague] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMatch, setActiveMatch] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [user, setUser] = useState(() => getSavedSession());
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [disabledLeagueIds, setDisabledLeagueIds] = useState([]);

  const activeLeagues = useMemo(
    () => ALLOWED_LEAGUES.filter((l) => !disabledLeagueIds.includes(l.id)),
    [disabledLeagueIds]
  );

  const loadData = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) {
        setIsSyncing(true);
      }

      const [filteredData, allLiveData] = await Promise.all([
        fetchMatches({
          leagueId: selectedLeague,
          status: statusFilter,
          search: searchQuery,
        }),
        fetchMatches({ status: "LIVE" }),
      ]);

      setMatches(filteredData);
      setLiveCount(allLiveData.length);
      setLoading(false);
      setIsSyncing(false);
    },
    [selectedLeague, statusFilter, searchQuery]
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  useLivePolling(() => loadData({ silent: true }), 30000);

  const handleLogin = async (credentials) => {
    const session = await loginStaff(credentials);
    setUser(session);
  };

  const handleLogout = () => {
    logoutStaff();
    setUser(null);
    setIsPanelOpen(false);
  };

  const handleUpdateMatchScore = (matchId, patch) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, ...patch } : m))
    );
  };

  const handleToggleLeague = (leagueId) => {
    setDisabledLeagueIds((prev) => {
      const next = prev.includes(leagueId)
        ? prev.filter((id) => id !== leagueId)
        : [...prev, leagueId];
      if (selectedLeague === leagueId && next.includes(leagueId)) {
        setSelectedLeague("ALL");
      }
      return next;
    });
  };

  const groupedMatches = useMemo(() => {
    const allowedIds = new Set(activeLeagues.map((l) => l.id));
    const sortedLeagues = [...activeLeagues].sort((a, b) => a.priority - b.priority);

    return sortedLeagues
      .filter((league) => allowedIds.has(league.id))
      .map((league) => ({
        league,
        matches: matches.filter((m) => m.leagueId === league.id),
      }))
      .filter((group) => group.matches.length > 0);
  }, [matches, activeLeagues]);

  const activeLeagueName = useMemo(() => {
    if (!activeMatch) return "";
    const found = ALLOWED_LEAGUES.find((l) => l.id === activeMatch.leagueId);
    return found ? `${found.name} (${found.country})` : "";
  }, [activeMatch]);

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
        user={user}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenPanel={() => setIsPanelOpen(true)}
        onLogout={handleLogout}
      />

      <div className="layout">
        <LeagueSidebar
          leagues={activeLeagues}
          selectedLeague={selectedLeague}
          onSelectLeague={setSelectedLeague}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        <main>
          <FilterBar
            statusFilter={statusFilter}
            onChangeStatus={setStatusFilter}
            liveCount={liveCount}
            isSyncing={isSyncing}
          />

          {loading ? (
            <EmptyState message="Inapakia mechi..." />
          ) : groupedMatches.length === 0 ? (
            <EmptyState message="Hakuna mechi zilizopatikana kwa kichujio ulichochagua." />
          ) : (
            groupedMatches.map(({ league, matches: leagueMatches }) => (
              <LeagueGroup
                key={league.id}
                league={league}
                matches={leagueMatches}
                onSelectMatch={setActiveMatch}
              />
            ))
          )}
        </main>
      </div>

      <MatchDetailsModal
        match={activeMatch}
        leagueName={activeLeagueName}
        onClose={() => setActiveMatch(null)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLogin}
      />

      <StaffPanelModal
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        user={user}
        matches={matches}
        onUpdateMatchScore={handleUpdateMatchScore}
        leagues={ALLOWED_LEAGUES}
        disabledLeagueIds={disabledLeagueIds}
        onToggleLeague={handleToggleLeague}
      />
    </>
  );
}