import { useState } from "react";

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await onLoginSuccess({ email, password });
      setEmail("");
      setPassword("");
      onClose();
    } catch (err) {
      setError(err.message || "Imeshindikana kuingia.");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword("password123");
    setError("");
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <strong>Staff Login</strong>
            <div className="league-card-sub">Ingia kama Admin au Moderator</div>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Funga dirisha"
          >
            ✕
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="staff-email">Barua pepe</label>
            <input
              id="staff-email"
              type="email"
              className="modal-input"
              placeholder="mf. admin@sokalike.tz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="staff-password">Nenosiri</label>
            <input
              id="staff-password"
              type="password"
              className="modal-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-btn" disabled={submitting}>
            {submitting ? "Inaingia..." : "Ingia"}
          </button>

          <div className="demo-box">
            <span className="league-card-sub">Jaribu akaunti za mfano:</span>
            <div className="demo-actions">
              <button
                type="button"
                className="ghost-btn"
                onClick={() => fillDemo("admin@sokalike.tz")}
              >
                Demo Admin
              </button>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => fillDemo("mod@sokalike.tz")}
              >
                Demo Moderator
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}