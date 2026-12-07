import { formatKickoffEAT } from "../utils/timeFormatter";

export default function MatchDetailsModal({ match, leagueName, onClose }) {
  if (!match) return null;

  const scoreText =
    match.homeScore !== null && match.awayScore !== null
      ? `${match.homeScore} - ${match.awayScore}`
      : `Saa ${formatKickoffEAT(match.kickoffUtc)} EAT`;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <strong>{leagueName}</strong>
            <div style={{ fontSize: "0.8rem", opacity: 0.85 }}>{match.venue}</div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Funga">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="scoreboard">
            <div className="scoreboard-team">{match.homeTeam}</div>
            <div className="scoreboard-score">{scoreText}</div>
            <div className="scoreboard-team">{match.awayTeam}</div>
          </div>

          <h3 style={{ fontSize: "0.92rem", margin: "14px 0 8px" }}>Matukio ya Mechi</h3>
          {match.events && match.events.length > 0 ? (
            <ul className="events-list">
              {match.events.map((ev, idx) => (
                <li key={idx} className="event-item">
                  <span>
                    <strong>{ev.minute}</strong> — {ev.player} ({ev.team})
                  </span>
                  <span>⚽ {ev.type}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>
              Hakuna matukio yaliyorekodiwa bado.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}