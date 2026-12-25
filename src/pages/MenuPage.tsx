import { useState } from 'react';
import type { Account } from '../accounts';
import { addItem } from '../cart';
import { CartCard } from '../components/CartCard';
import { CATEGORIES, type Category, formatPrice, MENU, type OrderLine } from '../menu';

interface Props {
  account: Account;
  cart: OrderLine[];
  onCartChange: (cart: OrderLine[]) => void;
  onPlaceOrder: () => void;
}

export function MenuPage({ account, cart, onCartChange, onPlaceOrder }: Props) {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const items = MENU.filter((item) => category === 'All' || item.category === category);

  return (
    <>
      <header>
        <p className="eyebrow">Menu</p>
        <h1>What are you having, {account.name}?</h1>
      </header>

      <div className="menu-hero">
        <div className="menu-hero__text">
          <p>Cooked by bots</p>
          <h2>10 seconds on the grill.</h2>
        </div>
        <CartCard
          cart={cart}
          isVip={account.role === 'VIP'}
          onCartChange={onCartChange}
          onPlaceOrder={onPlaceOrder}
        />
      </div>

      <div className="categories" role="group" aria-label="Categories">
        {(['All', ...CATEGORIES] as const).map((name) => (
          <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>

      <section className="menu-grid" aria-label="Menu items">
        {items.map((item) => {
          const quantity = cart.find((line) => line.item.id === item.id)?.quantity;
          return (
            <article key={item.id} className="menu-item">
              <img src={item.photo} alt="" />
              <div>
                <h3>{item.name}</h3>
                <p>
                  {formatPrice(item.price)}
                  {quantity && ` · ${quantity} added`}
                </p>
              </div>
              <button
                className="button button--primary"
                aria-label={`Add ${item.name}`}
                onClick={() => onCartChange(addItem(cart, item))}
              >
                Add
              </button>
            </article>
          );
        })}
      </section>
    </>
  );
}
