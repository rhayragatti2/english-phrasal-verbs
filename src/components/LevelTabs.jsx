import SectionSwitcher from "./SectionSwitcher";

export default function LevelTabs({
  activeSection,
  onSectionChange,
  title,
  subtitle,
  icon: Icon,
  tabs,
  tabColors,
  activeTab,
  onTabChange,
  counts,
}) {
  return (
    <header className="header">
      <SectionSwitcher
        activeSection={activeSection}
        onSectionChange={onSectionChange}
      />
      <div className="header-title">
        {Icon && <Icon size={36} />}
        <h1>{title}</h1>
      </div>
      <p className="header-subtitle">{subtitle}</p>
      <nav className="level-tabs" role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          const color = tabColors[tab];
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              className={`level-tab ${isActive ? "level-tab--active" : ""}`}
              style={{
                "--tab-color": color,
                borderColor: isActive ? color : "transparent",
                background: isActive ? `${color}15` : "transparent",
              }}
              onClick={() => onTabChange(tab)}
            >
              <span className="tab-label">{tab}</span>
              <span className="tab-count" style={{ background: color }}>
                {counts[tab] || 0}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
