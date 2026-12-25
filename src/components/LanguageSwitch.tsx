import { type Language, TEXTS, useLanguage } from '../language';

export function LanguageSwitch() {
  const { language, setLanguage, text } = useLanguage();

  return (
    <select
      className="language-switch"
      aria-label={text.language}
      value={language}
      onChange={(event) => setLanguage(event.target.value as Language)}
    >
      {Object.entries(TEXTS).map(([key, { shortName }]) => (
        <option key={key} value={key}>
          {shortName}
        </option>
      ))}
    </select>
  );
}
