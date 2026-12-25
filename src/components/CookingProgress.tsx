import { useLanguage } from '../language';
import { COOKING_TIME_MS } from '../orderController';
import { useNow } from '../useNow';

/** The bar and countdown for an order that a bot is cooking. */
export function CookingProgress({ startedAt }: { startedAt: number }) {
  const { text } = useLanguage();
  const now = useNow();
  const elapsed = Math.min(Math.max(now - startedAt, 0), COOKING_TIME_MS);
  const secondsLeft = Math.ceil((COOKING_TIME_MS - elapsed) / 1000);

  return (
    <div className="progress">
      <div className="progress__track">
        <div
          className="progress__bar"
          style={{ width: `${(elapsed / COOKING_TIME_MS) * 100}%` }}
        />
      </div>
      <span>{text.board.secondsLeft(secondsLeft)}</span>
    </div>
  );
}
