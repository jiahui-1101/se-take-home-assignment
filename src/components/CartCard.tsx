import { addItem, countItems, removeItem, totalPrice } from '../cart';
import { formatPrice, type OrderLine } from '../menu';
import { Icon } from './Icon';

interface Props {
  cart: OrderLine[];
  isVip: boolean;
  onCartChange: (cart: OrderLine[]) => void;
  onPlaceOrder: () => void;
}

export function CartCard({ cart, isVip, onCartChange, onPlaceOrder }: Props) {
  const count = countItems(cart);

  return (
    <section id="cart" className="cart" aria-label="Your order">
      <h2>
        Your order
        <span>{count === 1 ? '1 item' : `${count} items`}</span>
      </h2>

      {count === 0 ? (
        <p className="cart__empty">Nothing here yet. Add something from the menu.</p>
      ) : (
        <ul>
          {cart.map(({ item, quantity }) => (
            <li key={item.id}>
              <img className="thumbnail" src={item.photo} alt="" />
              <div>
                <strong>{item.name}</strong>
                <span>{formatPrice(item.price * quantity)}</span>
              </div>
              <div className="stepper">
                <button
                  aria-label={`Remove one ${item.name}`}
                  onClick={() => onCartChange(removeItem(cart, item))}
                >
                  <Icon name="minus" size={14} />
                </button>
                <span>{quantity}</span>
                <button
                  aria-label={`Add one more ${item.name}`}
                  onClick={() => onCartChange(addItem(cart, item))}
                >
                  <Icon name="plus" size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart__total">
        <span>Total</span>
        <strong>{formatPrice(totalPrice(cart))}</strong>
      </div>
      <button className="button button--primary" disabled={count === 0} onClick={onPlaceOrder}>
        {isVip ? 'Place VIP order' : 'Place order'}
      </button>
    </section>
  );
}
