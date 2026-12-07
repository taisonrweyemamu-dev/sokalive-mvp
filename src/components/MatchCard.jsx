import { formatKickoffEAT } from "../utils/timeFormatter";

export default function MatchCard({ match, onSelectMatch }) {
  const isLive = match.status === "LIVE";
  const isFinished = match.status === "FT";

  const statusText = isLive
    ? `${match.minute}'`
    : isFinished
    ? "FT"
    : formatKickoffEAT(match.kickoffUtc);

  const statusClass = isLive
    ? "status-badge status-live"
    : isFinished
    ? "status-badge status-ft"
    : "status-badge status-ns";

  const scoreText =
    match.homeScore !== null && match.awayScore !== null
      ? `${match.homeScore} - ${match.awayScore}`
      : "vs";

  return (
    <button
      type="button"
      className="match-row"
      onClick={() => onSelectMatch(match)}
      aria-label={`${match.homeTeam} dhidi ya ${match.awayTeam}`}
    >
      <span className={statusClass}>{statusText}</span>
      <span className="team-home">{match.homeTeam}</span>
      <span className={`score-pill ${isLive ? "live" : ""}`}>{scoreText}</span>
      <span className="team-away">{match.awayTeam}</span>
    </button>
  );
}