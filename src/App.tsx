import { useReducer } from 'react';
import { BotTimer } from './components/BotTimer';
import { Layout } from './components/Layout';
import { type Action, initialState, reducer } from './orderController';
import { KitchenPage } from './pages/KitchenPage';

export function App() {
  const [kitchen, dispatch] = useReducer(reducer, initialState);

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

      <Layout>
        <KitchenPage
          kitchen={kitchen}
          onAddOrder={(orderType) => send({ type: 'ADD_ORDER', orderType })}
          onAddBot={() => send({ type: 'ADD_BOT' })}
          onRemoveBot={() => send({ type: 'REMOVE_BOT' })}
        />
      </Layout>
    </>
  );
}
