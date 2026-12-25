import { useReducer, useState } from 'react';
import { BotTimer } from './components/BotTimer';
import { Layout } from './components/Layout';
import { type Page, PAGES } from './navigation';
import { type Action, initialState, reducer } from './orderController';
import { KitchenPage } from './pages/KitchenPage';
import { MenuPage } from './pages/MenuPage';

export function App() {
  // The kitchen lives here, above the pages, so it keeps running when people
  // change page.
  const [kitchen, dispatch] = useReducer(reducer, initialState);
  const [page, setPage] = useState<Page>(PAGES[0]);

  const send = (action: Action) => dispatch({ ...action, now: Date.now() });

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
        {page === 'menu' && <MenuPage />}
        {page === 'kitchen' && (
          <KitchenPage
            kitchen={kitchen}
            onAddOrder={(orderType) => send({ type: 'ADD_ORDER', orderType })}
            onAddBot={() => send({ type: 'ADD_BOT' })}
            onRemoveBot={() => send({ type: 'REMOVE_BOT' })}
          />
        )}
      </Layout>
    </>
  );
}
