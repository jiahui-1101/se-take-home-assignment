import { addItem, countItems, removeItem, totalPrice } from '../cart';
import { useLanguage } from '../language';
import { formatPrice, type OrderLine } from '../menu';
import { Icon } from './Icon';

interface Props {
  cart: OrderLine[];
  isVip: boolean;
  onCartChange: (cart: OrderLine[]) => void;
  onPlaceOrder: () => void;
}

export function CartCard({ cart, isVip, onCartChange, onPlaceOrder }: Props) {
  const { text, language } = useLanguage();
  const count = countItems(cart);

  return (
    <section id="cart" className="cart" aria-label={text.cart.title}>
      <h2>
        {text.cart.title}
        <span>{text.cart.count(count)}</span>
      </h2>

      {count === 0 ? (
        <p className="cart__empty">{text.cart.empty}</p>
      ) : (
        <ul>
          {cart.map(({ item, quantity }) => (
            <li key={item.id}>
              <img className="thumbnail" src={item.photo} alt="" />
              <div>
                <strong>{item.name[language]}</strong>
                <span>{formatPrice(item.price * quantity)}</span>
              </div>
              <div className="stepper">
                <button
                  aria-label={text.cart.removeOne(item.name[language])}
                  onClick={() => onCartChange(removeItem(cart, item))}
                >
                  <Icon name="minus" size={14} />
                </button>
                <span>{quantity}</span>
                <button
                  aria-label={text.cart.addOne(item.name[language])}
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
        <span>{text.cart.total}</span>
        <strong>{formatPrice(totalPrice(cart))}</strong>
      </div>
      <button className="button button--primary" disabled={count === 0} onClick={onPlaceOrder}>
        {isVip ? text.cart.placeVipOrder : text.cart.placeOrder}
      </button>
    </section>
  );
}
