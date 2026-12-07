import { useState } from "react";

export default function StaffPanelModal({
  isOpen,
  onClose,
  user,
  matches,
  onUpdateMatchScore,
  leagues,
  disabledLeagueIds,
  onToggleLeague,
}) {
  const [selectedMatchId, setSelectedMatchId] = useState(matches[0]?.id || "");
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);
  const [minute, setMinute] = useState(75);
  const [savedMsg, setSavedMsg] = useState("");

  if (!isOpen || !user) return null;

  const isAdmin = user.role === "admin";

  const handleMatchPick = (id) => {
    setSelectedMatchId(id);
    const m = matches.find((item) => item.id === id);
    if (m) {
      setHomeScore(m.homeScore ?? 0);
      setAwayScore(m.awayScore ?? 0);
      setMinute(m.minute ?? 45);
    }
    setSavedMsg("");
  };

  const handleSaveScore = (e) => {
    e.preventDefault();
    if (!selectedMatchId) return;
    onUpdateMatchScore(selectedMatchId, {
      homeScore: Number(homeScore),
      awayScore: Number(awayScore),
      minute: Number(minute),
      status: "LIVE",
    });
    setSavedMsg("Matokeo yamesasishwa kwenye MVP!");
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <strong>
              {isAdmin ? "Admin Control Panel" : "Moderator Desk"}
            </strong>
            <div className="league-card-sub">
              {user.name} • Role: {user.role.toUpperCase()}
            </div>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Funga paneli"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* Zana ya Moderator na Admin: Kusasisha matokeo */}
          <form onSubmit={handleSaveScore} className="panel-section">
            <h3 className="panel-title">Sasisha Matokeo ya Mechi (Live)</h3>

            <div className="form-group">
              <label htmlFor="panel-match">Chagua Mechi</label>
              <select
                id="panel-match"
                className="modal-input"
                value={selectedMatchId}
                onChange={(e) => handleMatchPick(e.target.value)}
              >
                {matches.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.homeTeam} vs {m.awayTeam} ({m.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="score-inputs-grid">
              <div className="form-group">
                <label htmlFor="home-g">Nyumbani</label>
                <input
                  id="home-g"
                  type="number"
                  min="0"
                  className="modal-input"
                  value={homeScore}
                  onChange={(e) => setHomeScore(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="away-g">Ugeni</label>
                <input
                  id="away-g"
                  type="number"
                  min="0"
                  className="modal-input"
                  value={awayScore}
                  onChange={(e) => setAwayScore(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="min-g">Dakika</label>
                <input
                  id="min-g"
                  type="number"
                  min="1"
                  max="120"
                  className="modal-input"
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                />
              </div>
            </div>

            {savedMsg && <p className="form-success">{savedMsg}</p>}
            <button type="submit" className="primary-btn">
              Hifadhi Mabadiliko
            </button>
          </form>

          {/* Zana ya Admin pekee: Kuwasha/kuzima ligi teule */}
          {isAdmin && (
            <div className="panel-section panel-divider">
              <h3 className="panel-title">Usimamizi wa Ligi Teule (Admin Pekee)</h3>
              <div className="league-toggle-list">
                {leagues.map((lg) => {
                  const active = !disabledLeagueIds.includes(lg.id);
                  return (
                    <label key={lg.id} className="toggle-row">
                      <span>
                        {lg.name} <small className="league-card-sub">({lg.country})</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => onToggleLeague(lg.id)}
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}