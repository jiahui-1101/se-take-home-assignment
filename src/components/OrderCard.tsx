import type { ReactNode } from 'react';
import type { Order } from '../orderController';

interface Props {
  order: Order;
  /** Shown on the right, such as the bot's name or the finishing time. */
  aside?: ReactNode;
  /** Shown underneath, such as the cooking progress. */
  children?: ReactNode;
}

export function OrderCard({ order, aside, children }: Props) {
  return (
    <li className="card">
      <div className="card__row">
        <div className="card__text">
          <strong>
            Order #{order.id} {order.type === 'VIP' && <span className="vip-tag">VIP</span>}
          </strong>
        </div>
        <span className="card__aside">{aside}</span>
      </div>
      {children}
    </li>
  );
}
