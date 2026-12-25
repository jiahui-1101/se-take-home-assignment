import type { Account } from '../accounts';
import { CookingProgress } from '../components/CookingProgress';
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

  return (
    <>
      <header>
        <p className="eyebrow">My orders</p>
        <h1>Follow your food</h1>
      </header>

      {kitchen.bots.length === 0 && (
        <p className="notice">
          No bots are running, so orders wait in PENDING. Sign in as the manager to add one.
        </p>
      )}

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
