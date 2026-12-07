import { formatTodayLabelEAT } from "../utils/timeFormatter";

const TABS = [
  { id: "ALL", label: "Zote" },
  { id: "LIVE", label: "Live", isLive: true },
  { id: "NS", label: "Zijazo" },
  { id: "FT", label: "Zilizomalizika" },
];

export default function FilterBar({ statusFilter, onChangeStatus, liveCount, isSyncing }) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="tablist" aria-label="Chuja hali ya mechi">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`filter-tab ${statusFilter === tab.id ? "active" : ""}`}
            onClick={() => onChangeStatus(tab.id)}
          >
            {tab.isLive && <span className="live-dot" />}
            <span>{tab.label}</span>
            {tab.isLive && <span>({liveCount})</span>}
          </button>
        ))}
      </div>

      <div className="status-meta">
        <span className="sync-pill">{isSyncing ? "Inasasisha..." : "Auto-Sync"}</span>
        <span>{formatTodayLabelEAT()}</span>
      </div>
    </div>
  );
}