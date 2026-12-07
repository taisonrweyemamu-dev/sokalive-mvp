export default function Navbar({
  searchQuery,
  onSearchChange,
  onOpenMenu,
  user,
  onOpenLogin,
  onOpenPanel,
  onLogout,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            type="button"
            className="hamburger-btn"
            onClick={onOpenMenu}
            aria-label="Fungua orodha ya ligi"
          >
            ☰
          </button>

          <div className="brand">
            <div className="brand-logo">SL</div>
            <div className="brand-text">
              <h1>SokaLive</h1>
              <span className="brand-sub">Afrika & Ligi Kuu</span>
            </div>
          </div>
        </div>

        <div className="navbar-right">
          <input
            type="search"
            className="search-input"
            placeholder="Tafuta timu (Simba, Yanga, Arsenal)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Tafuta timu"
          />
          <span className="tz-badge">EAT</span>

          {!user ? (
            <button type="button" className="auth-btn" onClick={onOpenLogin}>
              Login
            </button>
          ) : (
            <div className="user-controls">
              <span className={`role-pill ${user.role}`}>
                {user.role === "admin" ? "ADMIN" : "MOD"}
              </span>
              <button type="button" className="auth-btn" onClick={onOpenPanel}>
                Panel
              </button>
              <button type="button" className="logout-btn" onClick={onLogout}>
                Toka
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}