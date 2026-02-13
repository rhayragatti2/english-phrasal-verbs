import { useState, useMemo, useCallback } from "react";
import {
  FcGraduationCap,
  FcIdea,
  FcDocument,
  FcList,
  FcConferenceCall,
  FcBriefcase,
} from "react-icons/fc";
import phrasalVerbs from "./data/phrasalVerbs";
import idioms from "./data/idioms";
import vocabulary from "./data/vocabulary";
import LevelTabs from "./components/LevelTabs";
import SearchBar from "./components/SearchBar";
import VerbCard from "./components/VerbCard";
import "./App.css";

// ─── Section configurations ─────────────────────────────────

const CEFR_LEVELS = ["B1", "B1+", "B2", "B2+", "C1"];
const IDIOM_TOPICS = ["Everyday", "Work", "Emotions", "Success / Failure", "Communication"];

const LEVEL_COLORS = {
  B1: "#22c55e",
  "B1+": "#14b8a6",
  B2: "#3b82f6",
  "B2+": "#6366f1",
  C1: "#a855f7",
};

const IDIOM_TOPIC_COLORS = {
  Everyday: "#f97316",
  Work: "#0ea5e9",
  Emotions: "#e11d48",
  "Success / Failure": "#8b5cf6",
  Communication: "#14b8a6",
};

const VOCAB_LEVEL_COLORS = {
  B1: "#d97706",
  "B1+": "#b45309",
  B2: "#92400e",
  "B2+": "#78350f",
  C1: "#451a03",
};

const PV_FILTERS = [
  { value: "all", label: "All", Icon: FcList },
  { value: "general", label: "General", Icon: FcConferenceCall },
  { value: "business", label: "Business", Icon: FcBriefcase },
];

const IDIOM_FILTERS = [
  { value: "all", label: "All", Icon: FcList },
  { value: "general", label: "General", Icon: FcConferenceCall },
  { value: "business", label: "Business", Icon: FcBriefcase },
];

const VOCAB_FILTERS = [
  { value: "all", label: "All" },
  { value: "Business", label: "Business" },
  { value: "Finance", label: "Finance" },
  { value: "Technology", label: "Technology" },
  { value: "Negotiation", label: "Negotiation" },
  { value: "Travel", label: "Travel" },
  { value: "Professional", label: "Professional" },
];

const SECTION_CONFIG = {
  "phrasal-verbs": {
    title: "Phrasal Verbs",
    subtitle: "Master English phrasal verbs by CEFR level",
    icon: FcGraduationCap,
    tabs: CEFR_LEVELS,
    tabColors: LEVEL_COLORS,
    defaultTab: "B1",
    filters: PV_FILTERS,
    data: phrasalVerbs,
    placeholder: "Search verbs, meanings, or examples...",
    tabField: "level",
    filterField: "tag",
    titleField: "verb",
    searchFields: ["verb", "meaning", "example"],
  },
  idioms: {
    title: "English Idioms",
    subtitle: "Common English idioms for daily and business contexts",
    icon: FcIdea,
    tabs: IDIOM_TOPICS,
    tabColors: IDIOM_TOPIC_COLORS,
    defaultTab: "Everyday",
    filters: IDIOM_FILTERS,
    data: idioms,
    placeholder: "Search idioms, meanings, or examples...",
    tabField: "topic",
    filterField: "tag",
    titleField: "idiom",
    searchFields: ["idiom", "meaning", "example"],
  },
  vocabulary: {
    title: "Vocabulary",
    subtitle: "Professional vocabulary by CEFR level and topic",
    icon: FcDocument,
    tabs: CEFR_LEVELS,
    tabColors: VOCAB_LEVEL_COLORS,
    defaultTab: "B1",
    filters: VOCAB_FILTERS,
    data: vocabulary,
    placeholder: "Search words, meanings, or examples...",
    tabField: "level",
    filterField: "topic",
    titleField: "word",
    searchFields: ["word", "meaning", "example", "partOfSpeech"],
  },
};

// ─── App ────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("phrasal-verbs");
  const [activeTab, setActiveTab] = useState("B1");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const config = SECTION_CONFIG[activeSection];

  const handleSectionChange = useCallback((section) => {
    setActiveSection(section);
    setActiveTab(SECTION_CONFIG[section].defaultTab);
    setSearchQuery("");
    setCategoryFilter("all");
  }, []);

  // Count items per tab (respects search + category filters)
  const counts = useMemo(() => {
    const c = {};
    const q = searchQuery.toLowerCase();
    config.data.forEach((item) => {
      const matchesCategory =
        categoryFilter === "all" || item[config.filterField] === categoryFilter;
      const matchesSearch =
        !q ||
        config.searchFields.some((f) =>
          item[f]?.toLowerCase().includes(q)
        );
      if (matchesCategory && matchesSearch) {
        const tabValue = item[config.tabField];
        c[tabValue] = (c[tabValue] || 0) + 1;
      }
    });
    return c;
  }, [config, searchQuery, categoryFilter]);

  // Filtered items for the active tab
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return config.data.filter((item) => {
      if (item[config.tabField] !== activeTab) return false;
      if (
        categoryFilter !== "all" &&
        item[config.filterField] !== categoryFilter
      )
        return false;
      if (
        q &&
        !config.searchFields.some((f) =>
          item[f]?.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    });
  }, [config, activeTab, searchQuery, categoryFilter]);

  const totalItems =
    phrasalVerbs.length + idioms.length + vocabulary.length;

  return (
    <div className="app">
      <LevelTabs
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        title={config.title}
        subtitle={config.subtitle}
        icon={config.icon}
        tabs={config.tabs}
        tabColors={config.tabColors}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={counts}
      />

      <main className="main">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          filters={config.filters}
          placeholder={config.placeholder}
        />

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>No results found.</p>
            <p className="empty-state__hint">
              Try a different search term or filter.
            </p>
          </div>
        ) : (
          <div className="verb-grid">
            {filteredItems.map((item, i) => (
              <VerbCard
                key={`${item[config.titleField]}-${i}`}
                {...item}
                section={activeSection}
                badgeText={
                  activeSection === "idioms"
                    ? item.topic
                    : item.level
                }
                badgeColor={
                  activeSection === "idioms"
                    ? IDIOM_TOPIC_COLORS[item.topic]
                    : activeSection === "vocabulary"
                    ? VOCAB_LEVEL_COLORS[item.level]
                    : LEVEL_COLORS[item.level]
                }
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>
          Built for English learners &bull; {totalItems} items across
          phrasal verbs, idioms &amp; vocabulary
        </p>
      </footer>
    </div>
  );
}
