import { useReducer, useState } from 'react';
import { BotTimer } from './components/BotTimer';
import { Layout } from './components/Layout';
import { MENU, type OrderLine } from './menu';
import { type Page, PAGES } from './navigation';
import { type Action, initialState, type OrderType, reducer } from './orderController';
import { KitchenPage } from './pages/KitchenPage';
import { MenuPage } from './pages/MenuPage';

export function App() {
  // The kitchen lives here, above the pages, so it keeps running when people
  // change page.
  const [kitchen, dispatch] = useReducer(reducer, initialState);
  const [page, setPage] = useState<Page>(PAGES[0]);
  const [cart, setCart] = useState<OrderLine[]>([]);

  const send = (action: Action) => dispatch({ ...action, now: Date.now() });

  function placeOrder() {
    send({ type: 'ADD_ORDER', orderType: 'NORMAL', items: cart });
    setCart([]);
    setPage('kitchen');
  }

  /** The quick order buttons take one item, a different one each time. */
  function addCounterOrder(orderType: OrderType) {
    const item = MENU[kitchen.nextOrderId % MENU.length];
    send({ type: 'ADD_ORDER', orderType, items: [{ item, quantity: 1 }] });
  }

  return (
    <>
      {kitchen.bots.map((bot) => (
        <BotTimer
          key={bot.id}
          bot={bot}
          onDone={() => send({ type: 'COMPLETE_ORDER', botId: bot.id })}
        />
      ))}

      <Layout page={page} onNavigate={setPage}>
        {page === 'menu' && (
          <MenuPage cart={cart} onCartChange={setCart} onPlaceOrder={placeOrder} />
        )}
        {page === 'kitchen' && (
          <KitchenPage
            kitchen={kitchen}
            onAddOrder={addCounterOrder}
            onAddBot={() => send({ type: 'ADD_BOT' })}
            onRemoveBot={() => send({ type: 'REMOVE_BOT' })}
          />
        )}
      </Layout>
    </>
  );
}
