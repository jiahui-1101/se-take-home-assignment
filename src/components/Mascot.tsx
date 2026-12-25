/** What the mascot is doing. Each mood has its own picture in public/mascot. */
export type Mood = 'asleep' | 'cooking' | 'ready' | 'hiding';

/** Ding, the serving dome. The words beside it say the same, so it needs no alt text. */
export function Mascot({ mood }: { mood: Mood }) {
  return <img className={`mascot mascot--${mood}`} src={`/mascot/${mood}.svg`} alt="" />;
}
