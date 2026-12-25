import { useReducer, useState } from 'react';
import type { Account } from './accounts';
import { announce, stopAnnouncing } from './announce';
import { BotTimer } from './components/BotTimer';
import { Layout } from './components/Layout';
import { useLanguage } from './language';
import { MENU, type OrderLine } from './menu';
import { type Page, PAGES } from './navigation';
import { type Action, type Bot, initialState, type OrderType, reducer } from './orderController';
import { KitchenPage } from './pages/KitchenPage';
import { MenuPage } from './pages/MenuPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { PickupPage } from './pages/PickupPage';
import { SignInPage } from './pages/SignInPage';

export function App() {
  const { text } = useLanguage();

  // The kitchen lives here, above the sign-in, so it keeps running when people
  // change page or sign out and in as someone else.
  const [kitchen, dispatch] = useReducer(reducer, initialState);
  const [account, setAccount] = useState<Account | null>(null);
  const [page, setPage] = useState<Page>('menu');
  const [cart, setCart] = useState<OrderLine[]>([]);
  const [soundOn, setSoundOn] = useState(false);

  const send = (action: Action) => dispatch({ ...action, now: Date.now() });

  function signIn(newAccount: Account) {
    setAccount(newAccount);
    setPage(PAGES[newAccount.role][0]);
  }

  function signOut() {
    setAccount(null);
    setCart([]);
  }

  function placeOrder({ name, role }: Account) {
    const orderType = role === 'VIP' ? 'VIP' : 'NORMAL';
    send({ type: 'ADD_ORDER', orderType, items: cart, customer: name });
    setCart([]);
    setPage(role === 'MANAGER' ? 'kitchen' : 'orders');
  }

  /** The manager's quick order buttons take one item, a different one each time. */
  function addCounterOrder(orderType: OrderType) {
    const item = MENU[kitchen.nextOrderId % MENU.length];
    send({ type: 'ADD_ORDER', orderType, items: [{ item, quantity: 1 }], customer: null });
  }

  /** Once the sound is on, it calls out orders on every page, like a real restaurant's speaker. */
  function completeOrder(bot: Bot) {
    send({ type: 'COMPLETE_ORDER', botId: bot.id });
    if (soundOn && bot.cooking) {
      announce(text.pickup.orderIsReady(bot.cooking.order.id), text.locale);
    }
  }

  function toggleSound() {
    if (soundOn) stopAnnouncing();
    else announce(text.pickup.soundIsOn, text.locale);
    setSoundOn(!soundOn);
  }

  return (
    <>
      {kitchen.bots.map((bot) => (
        <BotTimer key={bot.id} bot={bot} onDone={() => completeOrder(bot)} />
      ))}

      {account ? (
        <Layout account={account} page={page} onNavigate={setPage} onSignOut={signOut}>
          {page === 'menu' && (
            <MenuPage
              account={account}
              cart={cart}
              onCartChange={setCart}
              onPlaceOrder={() => placeOrder(account)}
            />
          )}
          {page === 'orders' && <MyOrdersPage account={account} kitchen={kitchen} />}
          {page === 'pickup' && (
            <PickupPage kitchen={kitchen} soundOn={soundOn} onToggleSound={toggleSound} />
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
      ) : (
        <SignInPage onSignIn={signIn} />
      )}
    </>
  );
}
