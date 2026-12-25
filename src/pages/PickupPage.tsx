import { Icon } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { useLanguage } from '../language';
import type { KitchenState, Order } from '../orderController';

/** Older orders have been collected by now, so they leave the screen. */
const MAX_READY = 12;

interface Props {
  kitchen: KitchenState;
  soundOn: boolean;
  onToggleSound: () => void;
}

/** The screen above the counter, where customers look for their order number. */
export function PickupPage({ kitchen, soundOn, onToggleSound }: Props) {
  const { text } = useLanguage();
  const cooking = kitchen.bots.flatMap((bot) => bot.cooking?.order ?? []);
  const ready = kitchen.completed.slice(0, MAX_READY);

  return (
    <div className="pickup">
      <header className="pickup__header">
        <div>
          <p className="eyebrow">{text.pickup.eyebrow}</p>
          <h1>{text.pickup.title}</h1>
          <button
            className={`button ${soundOn ? 'button--light' : 'button--primary'}`}
            onClick={onToggleSound}
          >
            <Icon name={soundOn ? 'sound' : 'mute'} />
            {soundOn ? text.pickup.turnOffSound : text.pickup.turnOnSound}
          </button>
        </div>
        <Mascot mood={cooking.length > 0 ? 'cooking' : ready.length > 0 ? 'ready' : 'asleep'} />
      </header>
      <OrderNumbers
        title={text.pickup.preparing}
        orders={[...cooking, ...kitchen.pending]}
        emptyText={text.pickup.nonePreparing}
      />
      <OrderNumbers title={text.pickup.ready} orders={ready} emptyText={text.pickup.noneReady} />
    </div>
  );
}

interface OrderNumbersProps {
  title: string;
  orders: Order[];
  emptyText: string;
}

function OrderNumbers({ title, orders, emptyText }: OrderNumbersProps) {
  return (
    <section className="order-numbers" aria-label={title}>
      <h2>{title}</h2>
      {orders.length === 0 && <p>{emptyText}</p>}
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            {order.id}
            {order.type === 'VIP' && <span className="vip-tag">VIP</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
