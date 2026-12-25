import type { ReactNode } from 'react';
import { type Language, useLanguage } from '../language';
import type { OrderLine } from '../menu';
import type { Order } from '../orderController';

interface Props {
  order: Order;
  /** Shown on the left, in place of the food photo. */
  picture?: ReactNode;
  /** Shown on the right, such as the bot's name or the finishing time. */
  aside?: ReactNode;
  /** Shown underneath, such as the cooking progress. */
  children?: ReactNode;
}

export function OrderCard({ order, picture, aside, children }: Props) {
  const { text, language } = useLanguage();

  return (
    <li className="card">
      <div className="card__row">
        {picture ?? <img className="thumbnail" src={order.items[0].item.photo} alt="" />}
        <div className="card__text">
          <div className="card__title">
            <strong>
              {text.board.order(order.id)}{' '}
              {order.type === 'VIP' && <span className="vip-tag">VIP</span>}
            </strong>
            <span className="card__aside">{aside}</span>
          </div>
          <p>{describeItems(order.items, language)}</p>
        </div>
      </div>
      {children}
    </li>
  );
}

function describeItems(items: OrderLine[], language: Language): string {
  return items
    .map(({ item, quantity }) => (quantity > 1 ? `${quantity} × ` : '') + item.name[language])
    .join(', ');
}
