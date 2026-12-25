import type { Account } from '../accounts';
import { CookingProgress } from '../components/CookingProgress';
import { Mascot, type Mood } from '../components/Mascot';
import { OrderCard } from '../components/OrderCard';
import { OrderPanel } from '../components/OrderPanel';
import { formatTime } from '../formatTime';
import { useLanguage } from '../language';
import type { KitchenState, Order } from '../orderController';

interface Props {
  account: Account;
  kitchen: KitchenState;
}

/** The signed-in customer's own orders, wherever they are in the kitchen. */
export function MyOrdersPage({ account, kitchen }: Props) {
  const { text } = useLanguage();
  const isMine = (order: Order) => order.customer === account.name;
  const pending = kitchen.pending.filter(isMine);
  const cooking = kitchen.bots.flatMap((bot) => bot.cooking ?? []).filter((c) => isMine(c.order));
  const completed = kitchen.completed.filter(isMine);

  /** What the mascot tells the customer. */
  function getNews(): { mood: Mood; title: string; detail: string } {
    const { news } = text.orders;
    if (cooking.length > 0) return { mood: 'cooking', ...news.cooking };
    if (pending.length > 0 && kitchen.bots.length === 0) return { mood: 'asleep', ...news.noBots };
    if (pending.length > 0) return { mood: 'cooking', ...news.waiting };
    if (completed.length > 0) return { mood: 'ready', ...news.ready };
    return { mood: 'asleep', ...news.nothing };
  }

  const news = getNews();

  return (
    <>
      <header>
        <p className="eyebrow">{text.pages.orders}</p>
        <h1>{text.orders.title}</h1>
      </header>

      <div className="news" role="status">
        <Mascot mood={news.mood} />
        <p>
          <strong>{news.title}</strong> {news.detail}
        </p>
      </div>

      <div className="board">
        <OrderPanel
          title={text.board.pending}
          count={pending.length}
          emptyText={text.board.nonePending}
        >
          {pending.map((order) => {
            const ordersAhead = kitchen.pending.indexOf(order);
            return (
              <OrderCard
                key={order.id}
                order={order}
                aside={ordersAhead === 0 ? text.orders.next : text.orders.ahead(ordersAhead)}
              />
            );
          })}
        </OrderPanel>

        <OrderPanel
          title={text.board.cooking}
          count={cooking.length}
          emptyText={text.board.noneCooking}
        >
          {cooking.map(({ order, startedAt }) => (
            <OrderCard key={order.id} order={order}>
              <CookingProgress startedAt={startedAt} />
            </OrderCard>
          ))}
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
