import { useState } from 'react';
import { CATEGORIES, type Category, formatPrice, MENU } from '../menu';

export function MenuPage() {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const items = MENU.filter((item) => category === 'All' || item.category === category);

  return (
    <>
      <header>
        <p className="eyebrow">Menu</p>
        <h1>What are you having?</h1>
      </header>

      <div className="menu-hero">
        <div className="menu-hero__text">
          <p>Cooked by bots</p>
          <h2>10 seconds on the grill.</h2>
        </div>
      </div>

      <div className="categories" role="group" aria-label="Categories">
        {(['All', ...CATEGORIES] as const).map((name) => (
          <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>

      <section className="menu-grid" aria-label="Menu items">
        {items.map((item) => (
          <article key={item.id} className="menu-item">
            <img src={item.photo} alt="" />
            <div>
              <h3>{item.name}</h3>
              <p>{formatPrice(item.price)}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
