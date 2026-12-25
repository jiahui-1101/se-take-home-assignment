import type { Account } from '../accounts';
import { CookingProgress } from '../components/CookingProgress';
import { Mascot, type Mood } from '../components/Mascot';
import { OrderCard } from '../components/OrderCard';
import { OrderPanel } from '../components/OrderPanel';
import { formatTime } from '../formatTime';
import type { KitchenState, Order } from '../orderController';

interface Props {
  account: Account;
  kitchen: KitchenState;
}

/** The signed-in customer's own orders, wherever they are in the kitchen. */
export function MyOrdersPage({ account, kitchen }: Props) {
  const isMine = (order: Order) => order.customer === account.name;
  const pending = kitchen.pending.filter(isMine);
  const cooking = kitchen.bots.flatMap((bot) => bot.cooking ?? []).filter((c) => isMine(c.order));
  const completed = kitchen.completed.filter(isMine);

  /** What the mascot tells the customer. */
  function getNews(): { mood: Mood; title: string; text: string } {
    if (cooking.length > 0) {
      return {
        mood: 'cooking',
        title: 'Your food is on the grill',
        text: 'Every order takes 10 seconds.',
      };
    }
    if (pending.length > 0 && kitchen.bots.length === 0) {
      return {
        mood: 'asleep',
        title: 'The kitchen is asleep',
        text: 'Sign in as the manager and add a bot to wake it up.',
      };
    }
    if (pending.length > 0) {
      return {
        mood: 'cooking',
        title: 'You are in the queue',
        text: 'The bots are busy with the orders before yours.',
      };
    }
    if (completed.length > 0) {
      return { mood: 'ready', title: 'Your order is ready', text: 'Enjoy your meal!' };
    }
    return { mood: 'asleep', title: 'Nothing ordered yet', text: 'Pick something from the menu.' };
  }

  const news = getNews();

  return (
    <>
      <header>
        <p className="eyebrow">My orders</p>
        <h1>Follow your food</h1>
      </header>

      <div className="news" role="status">
        <Mascot mood={news.mood} />
        <p>
          <strong>{news.title}</strong> {news.text}
        </p>
      </div>

      <div className="board">
        <OrderPanel title="PENDING" count={pending.length} emptyText="No orders waiting.">
          {pending.map((order) => {
            const ordersAhead = kitchen.pending.indexOf(order);
            return (
              <OrderCard
                key={order.id}
                order={order}
                aside={ordersAhead === 0 ? 'Next up' : `${ordersAhead} ahead`}
              />
            );
          })}
        </OrderPanel>

        <OrderPanel title="COOKING" count={cooking.length} emptyText="Nothing on the grill.">
          {cooking.map(({ order, startedAt }) => (
            <OrderCard key={order.id} order={order}>
              <CookingProgress startedAt={startedAt} />
            </OrderCard>
          ))}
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
