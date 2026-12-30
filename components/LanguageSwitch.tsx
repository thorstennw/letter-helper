import { LANGUAGES, type Language } from "@/lib/letter";

const NAMES: Record<Language, string> = { en: "English", de: "Deutsch" };

type Props = { language: Language; onChange: (language: Language) => void };

export function LanguageSwitch({ language, onChange }: Props) {
  return (
    <div className="language-switch" role="group" aria-label="Language / Sprache">
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={option === language}
          onClick={() => onChange(option)}
        >
          {NAMES[option]}
        </button>
      ))}
    </div>
  );
}
