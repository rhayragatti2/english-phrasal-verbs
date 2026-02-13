import { FcBriefcase, FcConferenceCall } from "react-icons/fc";

const LEVEL_COLORS = {
  B1: "#22c55e",
  "B1+": "#14b8a6",
  B2: "#3b82f6",
  "B2+": "#6366f1",
  C1: "#a855f7",
};

export default function VerbCard({ verb, meaning, example, tag, level }) {
  const isBusiness = tag === "business";
  const color = LEVEL_COLORS[level];

  return (
    <article className="verb-card">
      <div className="verb-card__header">
        <h3 className="verb-card__verb" style={{ color }}>
          {verb}
        </h3>
        <span className={`verb-card__tag verb-card__tag--${tag}`}>
          {isBusiness ? <FcBriefcase size={14} /> : <FcConferenceCall size={14} />}
          {isBusiness ? "Business" : "General"}
        </span>
      </div>
      <p className="verb-card__meaning">{meaning}</p>
      <p className="verb-card__example">"{example}"</p>
      <span className="verb-card__level" style={{ background: color }}>
        {level}
      </span>
    </article>
  );
}
