import { FcGraduationCap } from "react-icons/fc";

const LEVELS = ["B1", "B1+", "B2", "B2+", "C1"];

const LEVEL_COLORS = {
  B1: "#22c55e",
  "B1+": "#14b8a6",
  B2: "#3b82f6",
  "B2+": "#6366f1",
  C1: "#a855f7",
};

export default function LevelTabs({ activeLevel, onLevelChange, counts }) {
  return (
    <header className="header">
      <div className="header-title">
        <FcGraduationCap size={36} />
        <h1>Phrasal Verbs</h1>
      </div>
      <p className="header-subtitle">Master English phrasal verbs by CEFR level</p>
      <nav className="level-tabs" role="tablist">
        {LEVELS.map((level) => {
          const isActive = activeLevel === level;
          const color = LEVEL_COLORS[level];
          return (
            <button
              key={level}
              role="tab"
              aria-selected={isActive}
              className={`level-tab ${isActive ? "level-tab--active" : ""}`}
              style={{
                "--tab-color": color,
                borderColor: isActive ? color : "transparent",
                background: isActive ? `${color}15` : "transparent",
              }}
              onClick={() => onLevelChange(level)}
            >
              <span className="tab-label">{level}</span>
              <span
                className="tab-count"
                style={{ background: color }}
              >
                {counts[level] || 0}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
