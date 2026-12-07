export default function LeagueSidebar({
  leagues,
  selectedLeague,
  onSelectLeague,
  isOpenMobile,
  onCloseMobile,
}) {
  const africaLeagues = leagues.filter((l) => l.region === "Afrika");
  const europeLeagues = leagues.filter((l) => l.region === "Ulaya");

  const handleSelect = (id) => {
    onSelectLeague(id);
    onCloseMobile();
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpenMobile ? "open" : ""}`}
        onClick={onCloseMobile}
      />

      <aside
        className={`sidebar ${isOpenMobile ? "open" : ""}`}
        aria-label="Orodha ya Ligi"
      >
        <div className="sidebar-header">
          <h2 className="sidebar-title">Ligi Teule</h2>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Funga orodha ya ligi"
          >
            ✕
          </button>
        </div>

        <div className="region-group">
          <ul className="league-list">
            <li>
              <button
                type="button"
                className={`league-btn ${selectedLeague === "ALL" ? "active" : ""}`}
                onClick={() => handleSelect("ALL")}
              >
                <span>Ligi Zote Teule</span>
                <span className="league-country-tag">All</span>
              </button>
            </li>
          </ul>
        </div>

        <div className="region-group">
          <div className="region-label">Afrika</div>
          <ul className="league-list">
            {africaLeagues.map((league) => (
              <li key={league.id}>
                <button
                  type="button"
                  className={`league-btn ${selectedLeague === league.id ? "active" : ""}`}
                  onClick={() => handleSelect(league.id)}
                >
                  <span>{league.name}</span>
                  <span className="league-country-tag">{league.country}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="region-group">
          <div className="region-label">Ulaya</div>
          <ul className="league-list">
            {europeLeagues.map((league) => (
              <li key={league.id}>
                <button
                  type="button"
                  className={`league-btn ${selectedLeague === league.id ? "active" : ""}`}
                  onClick={() => handleSelect(league.id)}
                >
                  <span>{league.name}</span>
                  <span className="league-country-tag">{league.country}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}