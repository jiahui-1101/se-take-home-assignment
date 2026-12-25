import { useReducer } from 'react';
import { Layout } from './components/Layout';
import { initialState, reducer } from './orderController';
import { KitchenPage } from './pages/KitchenPage';

export function App() {
  const [kitchen, dispatch] = useReducer(reducer, initialState);

  return (
    <Layout>
      <KitchenPage
        kitchen={kitchen}
        onAddOrder={(orderType) => dispatch({ type: 'ADD_ORDER', orderType })}
        onAddBot={() => dispatch({ type: 'ADD_BOT' })}
        onRemoveBot={() => dispatch({ type: 'REMOVE_BOT' })}
      />
    </Layout>
  );
}
