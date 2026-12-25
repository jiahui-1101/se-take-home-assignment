import { CookingProgress } from '../components/CookingProgress';
import { Mascot } from '../components/Mascot';
import { OrderCard } from '../components/OrderCard';
import { OrderPanel } from '../components/OrderPanel';
import { formatTime } from '../formatTime';
import { useLanguage } from '../language';
import type { KitchenState, OrderType } from '../orderController';

interface Props {
  kitchen: KitchenState;
  onAddOrder: (type: OrderType) => void;
  onAddBot: () => void;
  onRemoveBot: () => void;
}

/** The manager's board: every order, every bot, and the buttons that control them. */
export function KitchenPage({ kitchen, onAddOrder, onAddBot, onRemoveBot }: Props) {
  const { text } = useLanguage();
  const { pending, bots, completed } = kitchen;
  const cookingCount = bots.filter((bot) => bot.cooking).length;

  return (
    <>
      <header className="kitchen-hero">
        <p className="eyebrow">{text.pages.kitchen}</p>
        <h1>
          {bots.length === 0
            ? text.kitchen.noBots
            : text.kitchen.botsCooking(cookingCount, bots.length)}
        </h1>
        <div className="kitchen-hero__buttons">
          <button className="button button--light" onClick={() => onAddOrder('NORMAL')}>
            {text.kitchen.newNormalOrder}
          </button>
          <button className="button button--primary" onClick={() => onAddOrder('VIP')}>
            {text.kitchen.newVipOrder}
          </button>
          <button className="button button--outline" onClick={onAddBot}>
            {text.kitchen.addBot}
          </button>
          <button className="button button--outline" onClick={onRemoveBot} disabled={bots.length === 0}>
            {text.kitchen.removeBot}
          </button>
        </div>
        <Mascot mood={cookingCount > 0 ? 'cooking' : 'asleep'} />
      </header>

      <div className="board">
        <OrderPanel
          title={text.board.pending}
          count={pending.length}
          emptyText={text.board.nonePending}
        >
          {pending.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              aside={order.customer ?? text.kitchen.counter}
            />
          ))}
        </OrderPanel>

        <OrderPanel title={text.board.bots} count={bots.length} emptyText={text.board.noBots}>
          {bots.map((bot) => {
            const name = <span className="bot-name">{text.kitchen.bot(bot.id)}</span>;
            return bot.cooking ? (
              <OrderCard
                key={bot.id}
                order={bot.cooking.order}
                picture={<Mascot mood="cooking" />}
                aside={name}
              >
                <CookingProgress startedAt={bot.cooking.startedAt} />
              </OrderCard>
            ) : (
              <li key={bot.id} className="card card--idle">
                <Mascot mood="asleep" />
                {name}
                {text.kitchen.idle}
              </li>
            );
          })}
        </OrderPanel>

        <OrderPanel
          title={text.board.complete}
          count={completed.length}
          emptyText={text.board.noneComplete}
        >
          {completed.map((order) => (
            <OrderCard key={order.id} order={order} aside={formatTime(order.completedAt)} />
          ))}
        </OrderPanel>
      </div>
    </>
  );
}
