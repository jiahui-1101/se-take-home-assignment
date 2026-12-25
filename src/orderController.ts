import type { OrderLine } from './menu';

/**
 * All order and bot rules live here as pure functions: state in, new state out.
 * There is no React and no timer in this file, so every rule can be unit tested.
 */

export const COOKING_TIME_MS = 10_000;

export type OrderType = 'NORMAL' | 'VIP';

export interface Order {
  id: number;
  type: OrderType;
  items: OrderLine[];
  /** Who placed it, or null when the manager added it at the counter. */
  customer: string | null;
}

export interface CompletedOrder extends Order {
  completedAt: number;
}

export interface Bot {
  id: number;
  /** What the bot is cooking, or null when it is IDLE. */
  cooking: { order: Order; startedAt: number } | null;
}

export interface KitchenState {
  /** Always in cooking order: the next order to be picked up is first. */
  pending: Order[];
  /** Oldest bot first. */
  bots: Bot[];
  /** Latest finished order first. */
  completed: CompletedOrder[];
  nextOrderId: number;
  nextBotId: number;
}

export type Action =
  | { type: 'ADD_ORDER'; orderType: OrderType; items: OrderLine[]; customer: string | null }
  | { type: 'ADD_BOT' }
  | { type: 'REMOVE_BOT' }
  | { type: 'COMPLETE_ORDER'; botId: number };

/** Actions carry the time, so that the reducer never has to read the clock. */
export type TimedAction = Action & { now: number };

export const initialState: KitchenState = {
  pending: [],
  bots: [],
  completed: [],
  nextOrderId: 1001,
  nextBotId: 1,
};

/** Lower number is cooked first. */
const PRIORITY: Record<OrderType, number> = { VIP: 0, NORMAL: 1 };

export function reducer(state: KitchenState, action: TimedAction): KitchenState {
  return assignOrdersToIdleBots(applyAction(state, action), action.now);
}

function applyAction(state: KitchenState, action: TimedAction): KitchenState {
  switch (action.type) {
    case 'ADD_ORDER': {
      const order: Order = {
        id: state.nextOrderId,
        type: action.orderType,
        items: action.items,
        customer: action.customer,
      };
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
          ? addToPending(state.pending, newestBot.cooking.order)
          : state.pending,
      };
    }

    case 'COMPLETE_ORDER': {
      const bot = state.bots.find((b) => b.id === action.botId);
      if (!bot?.cooking) return state;
      return {
        ...state,
        bots: state.bots.map((b) => (b === bot ? { ...b, cooking: null } : b)),
        completed: [{ ...bot.cooking.order, completedAt: action.now }, ...state.completed],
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
function assignOrdersToIdleBots(state: KitchenState, now: number): KitchenState {
  const pending = [...state.pending];
  const bots = state.bots.map((bot) => {
    if (bot.cooking) return bot;
    const order = pending.shift();
    return order ? { ...bot, cooking: { order, startedAt: now } } : bot;
  });
  return { ...state, pending, bots };
}
