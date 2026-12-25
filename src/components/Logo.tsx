import { useLanguage } from '../language';

/** The burger bot mark with the app's name. */
export function Logo() {
  const { text } = useLanguage();

  return (
    <div className="logo">
      <img src="/logo.svg" alt="" />
      <div>
        <strong>Bun &amp; Bot</strong>
        <span>{text.appName}</span>
      </div>
    </div>
  );
}
