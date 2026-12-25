import { useState } from 'react';
import type { Account } from '../accounts';
import { addItem, totalPrice } from '../cart';
import { CartCard } from '../components/CartCard';
import { useLanguage } from '../language';
import { CATEGORIES, type Category, formatPrice, MENU, type OrderLine } from '../menu';

interface Props {
  account: Account;
  cart: OrderLine[];
  onCartChange: (cart: OrderLine[]) => void;
  onPlaceOrder: () => void;
}

export function MenuPage({ account, cart, onCartChange, onPlaceOrder }: Props) {
  const { text, language } = useLanguage();
  const [category, setCategory] = useState<Category | 'All'>('All');
  const items = MENU.filter((item) => category === 'All' || item.category === category);

  return (
    <div className="menu-page">
      <header>
        <p className="eyebrow">{text.pages.menu}</p>
        <h1>{text.menu.title(account.name)}</h1>
      </header>

      <div className="menu-hero">
        <p>{text.menu.slogan}</p>
        <h2>{text.menu.promise}</h2>
      </div>

      <div className="categories" role="group" aria-label={text.menu.categories}>
        {(['All', ...CATEGORIES] as const).map((name) => (
          <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
            {text.menu.categoryNames[name]}
          </button>
        ))}
      </div>

      <section className="menu-grid" aria-label={text.menu.items}>
        {items.map((item) => {
          const quantity = cart.find((line) => line.item.id === item.id)?.quantity;
          return (
            <article key={item.id} className="menu-item">
              <img src={item.photo} alt="" />
              <div>
                <h3>{item.name[language]}</h3>
                <p>
                  {formatPrice(item.price)}
                  {quantity && <strong>{text.menu.added(quantity)}</strong>}
                </p>
              </div>
              <button
                className="button button--primary"
                aria-label={text.menu.addItem(item.name[language])}
                onClick={() => onCartChange(addItem(cart, item))}
              >
                {text.menu.add}
              </button>
            </article>
          );
        })}
      </section>

      {/* Only on phones, where the cart is below the food. */}
      {cart.length > 0 && (
        <a className="cart-link" href="#cart">
          {text.menu.viewOrder}
          <span>{formatPrice(totalPrice(cart))}</span>
        </a>
      )}

      <CartCard
        cart={cart}
        isVip={account.role === 'VIP'}
        onCartChange={onCartChange}
        onPlaceOrder={onPlaceOrder}
      />
    </div>
  );
}
