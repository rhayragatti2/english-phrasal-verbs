import { FcBriefcase, FcConferenceCall } from "react-icons/fc";

export default function VerbCard({
  // Common
  meaning,
  example,
  section,
  badgeText,
  badgeColor,
  // Phrasal verbs
  verb,
  tag,
  // Idioms
  idiom,
  // Vocabulary
  word,
  partOfSpeech,
  topic,
}) {
  const title = verb || idiom || word;
  const isBusiness = tag === "business";

  // For phrasal verbs & idioms: show general/business tag
  // For vocabulary: show topic tag
  const showCategoryTag = section !== "vocabulary";
  const showTopicTag = section === "vocabulary" && topic;

  return (
    <article className="verb-card">
      <div className="verb-card__header">
        <div className="verb-card__title-group">
          <h3 className="verb-card__verb" style={{ color: badgeColor }}>
            {title}
          </h3>
          {partOfSpeech && (
            <span className="verb-card__pos">{partOfSpeech}</span>
          )}
        </div>
        {showCategoryTag && (
          <span className={`verb-card__tag verb-card__tag--${tag}`}>
            {isBusiness ? (
              <FcBriefcase size={14} />
            ) : (
              <FcConferenceCall size={14} />
            )}
            {isBusiness ? "Business" : "General"}
          </span>
        )}
        {showTopicTag && (
          <span className={`verb-card__tag verb-card__tag--topic verb-card__tag--${topic.toLowerCase().replace(/\s+/g, "-")}`}>
            {topic}
          </span>
        )}
      </div>
      <p className="verb-card__meaning">{meaning}</p>
      <p className="verb-card__example">"{example}"</p>
      {badgeText && (
        <span className="verb-card__level" style={{ background: badgeColor }}>
          {badgeText}
        </span>
      )}
    </article>
  );
}
