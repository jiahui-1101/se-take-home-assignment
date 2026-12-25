import { useEffect, useEffectEvent } from 'react';
import { type Bot, COOKING_TIME_MS } from '../orderController';

interface Props {
  bot: Bot;
  onDone: () => void;
}

/**
 * Finishes a bot's order after 10 seconds. It draws nothing: App keeps one of these
 * for every bot, so cooking carries on whichever page is open.
 */
export function BotTimer({ bot, onDone }: Props) {
  const orderId = bot.cooking?.order.id;
  const handleDone = useEffectEvent(onDone);

  // One timer per order. React runs the cleanup when the bot is removed, which
  // cancels the timer, so a removed bot can never complete its order.
  useEffect(() => {
    if (orderId === undefined) return;
    const timer = setTimeout(() => handleDone(), COOKING_TIME_MS);
    return () => clearTimeout(timer);
  }, [orderId]);

  return null;
}
