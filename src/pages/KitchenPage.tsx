import { CookingProgress } from '../components/CookingProgress';
import { Mascot } from '../components/Mascot';
import { OrderCard } from '../components/OrderCard';
import { OrderPanel } from '../components/OrderPanel';
import { formatTime } from '../formatTime';
import type { KitchenState, OrderType } from '../orderController';

interface Props {
  kitchen: KitchenState;
  onAddOrder: (type: OrderType) => void;
  onAddBot: () => void;
  onRemoveBot: () => void;
}

/** The manager's board: every order, every bot, and the buttons that control them. */
export function KitchenPage({ kitchen, onAddOrder, onAddBot, onRemoveBot }: Props) {
  const { pending, bots, completed } = kitchen;
  const cookingCount = bots.filter((bot) => bot.cooking).length;

  return (
    <>
      <header className="kitchen-hero">
        <p className="eyebrow">Kitchen</p>
        <h1>{bots.length === 0 ? 'No bots yet' : `${cookingCount} of ${bots.length} bots cooking`}</h1>
        <div className="kitchen-hero__buttons">
          <button className="button button--light" onClick={() => onAddOrder('NORMAL')}>
            New Normal Order
          </button>
          <button className="button button--primary" onClick={() => onAddOrder('VIP')}>
            New VIP Order
          </button>
          <button className="button button--outline" onClick={onAddBot}>
            + Bot
          </button>
          <button className="button button--outline" onClick={onRemoveBot} disabled={bots.length === 0}>
            - Bot
          </button>
        </div>
        <Mascot mood={cookingCount > 0 ? 'cooking' : 'asleep'} />
      </header>

      <div className="board">
        <OrderPanel title="PENDING" count={pending.length} emptyText="No orders waiting.">
          {pending.map((order) => (
            <OrderCard key={order.id} order={order} aside={order.customer} />
          ))}
        </OrderPanel>

        <OrderPanel title="BOTS" count={bots.length} emptyText="Add a bot to start cooking.">
          {bots.map((bot) => {
            const name = <span className="bot-name">Bot {bot.id}</span>;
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
                IDLE
              </li>
            );
          })}
        </OrderPanel>

        <OrderPanel title="COMPLETE" count={completed.length} emptyText="No finished orders yet.">
          {completed.map((order) => (
            <OrderCard key={order.id} order={order} aside={formatTime(order.completedAt)} />
          ))}
        </OrderPanel>
      </div>
    </>
  );
}
