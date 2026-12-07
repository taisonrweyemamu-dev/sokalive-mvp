import MatchCard from "./MatchCard";

export default function LeagueGroup({ league, matches, onSelectMatch }) {
  return (
    <section className="league-card">
      <header className="league-card-header">
        <div className="league-card-title">
          <span>{league.name}</span>
          <span className="league-card-sub">• {league.country}</span>
        </div>
        <span className="match-count">{matches.length} mechi</span>
      </header>

      <div>
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} onSelectMatch={onSelectMatch} />
        ))}
      </div>
    </section>
  );
}