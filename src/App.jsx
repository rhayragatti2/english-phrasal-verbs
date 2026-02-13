import { useState, useMemo } from "react";
import phrasalVerbs from "./data/phrasalVerbs";
import LevelTabs from "./components/LevelTabs";
import SearchBar from "./components/SearchBar";
import VerbCard from "./components/VerbCard";
import "./App.css";

export default function App() {
  const [activeLevel, setActiveLevel] = useState("B1");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Count verbs per level (respects search + category filters)
  const counts = useMemo(() => {
    const c = {};
    const q = searchQuery.toLowerCase();
    phrasalVerbs.forEach((v) => {
      const matchesCategory =
        categoryFilter === "all" || v.tag === categoryFilter;
      const matchesSearch =
        !q ||
        v.verb.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q);
      if (matchesCategory && matchesSearch) {
        c[v.level] = (c[v.level] || 0) + 1;
      }
    });
    return c;
  }, [searchQuery, categoryFilter]);

  // Filtered verbs for the active tab
  const filteredVerbs = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return phrasalVerbs.filter((v) => {
      if (v.level !== activeLevel) return false;
      if (categoryFilter !== "all" && v.tag !== categoryFilter) return false;
      if (
        q &&
        !v.verb.toLowerCase().includes(q) &&
        !v.meaning.toLowerCase().includes(q) &&
        !v.example.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [activeLevel, searchQuery, categoryFilter]);

  return (
    <div className="app">
      <LevelTabs
        activeLevel={activeLevel}
        onLevelChange={setActiveLevel}
        counts={counts}
      />

      <main className="main">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
        />

        {filteredVerbs.length === 0 ? (
          <div className="empty-state">
            <p>No phrasal verbs found.</p>
            <p className="empty-state__hint">
              Try a different search term or filter.
            </p>
          </div>
        ) : (
          <div className="verb-grid">
            {filteredVerbs.map((v, i) => (
              <VerbCard key={`${v.verb}-${i}`} {...v} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>
          Built for English learners &bull; {phrasalVerbs.length} phrasal verbs
          across 5 CEFR levels
        </p>
      </footer>
    </div>
  );
}
