import { FcReading, FcIdea, FcDocument } from "react-icons/fc";

const SECTIONS = [
  { id: "phrasal-verbs", label: "Phrasal Verbs", Icon: FcReading },
  { id: "idioms", label: "Idioms", Icon: FcIdea },
  { id: "vocabulary", label: "Vocabulary", Icon: FcDocument },
];

export default function SectionSwitcher({ activeSection, onSectionChange }) {
  return (
    <div className="section-switcher">
      {SECTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`section-switcher__btn ${
            activeSection === id ? "section-switcher__btn--active" : ""
          }`}
          onClick={() => onSectionChange(id)}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
