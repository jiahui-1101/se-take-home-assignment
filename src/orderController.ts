/**
 * All order and bot rules live here as pure functions: state in, new state out.
 * There is no React in this file, so every rule can be unit tested.
 */

export type OrderType = 'NORMAL' | 'VIP';

export interface Order {
  id: number;
  type: OrderType;
}

export interface Bot {
  id: number;
  /** The order the bot is cooking, or null when it is IDLE. */
  cooking: Order | null;
}

export interface KitchenState {
  /** Always in cooking order: the next order to be picked up is first. */
  pending: Order[];
  /** Oldest bot first. */
  bots: Bot[];
  nextOrderId: number;
  nextBotId: number;
}

export type Action =
  | { type: 'ADD_ORDER'; orderType: OrderType }
  | { type: 'ADD_BOT' }
  | { type: 'REMOVE_BOT' };

export const initialState: KitchenState = {
  pending: [],
  bots: [],
  nextOrderId: 1001,
  nextBotId: 1,
};

/** Lower number is cooked first. */
const PRIORITY: Record<OrderType, number> = { VIP: 0, NORMAL: 1 };

export function reducer(state: KitchenState, action: Action): KitchenState {
  return assignOrdersToIdleBots(applyAction(state, action));
}

function applyAction(state: KitchenState, action: Action): KitchenState {
  switch (action.type) {
    case 'ADD_ORDER': {
      const order: Order = { id: state.nextOrderId, type: action.orderType };
      return {
        ...state,
        pending: addToPending(state.pending, order),
        nextOrderId: state.nextOrderId + 1,
      };
    }

    case 'ADD_BOT':
      return {
        ...state,
        bots: [...state.bots, { id: state.nextBotId, cooking: null }],
        nextBotId: state.nextBotId + 1,
      };

    case 'REMOVE_BOT': {
      const newestBot = state.bots.at(-1);
      if (!newestBot) return state;
      return {
        ...state,
        bots: state.bots.slice(0, -1),
        pending: newestBot.cooking
          ? addToPending(state.pending, newestBot.cooking)
          : state.pending,
      };
    }
  }
}

/**
 * Sorts by priority, then by order number. Order numbers only ever increase, so
 * this puts a new order behind its equals, and also puts an order returned by a
 * removed bot back in its original position.
 */
function addToPending(pending: Order[], order: Order): Order[] {
  return [...pending, order].sort(
    (a, b) => PRIORITY[a.type] - PRIORITY[b.type] || a.id - b.id,
  );
}

/** Runs after every action, so a bot is never idle while an order is waiting. */
function assignOrdersToIdleBots(state: KitchenState): KitchenState {
  const pending = [...state.pending];
  const bots = state.bots.map((bot) =>
    bot.cooking ? bot : { ...bot, cooking: pending.shift() ?? null },
  );
  return { ...state, pending, bots };
}
