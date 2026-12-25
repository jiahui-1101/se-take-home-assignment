/**
 * All order rules live here as pure functions: state in, new state out.
 * There is no React in this file, so every rule can be unit tested.
 */

export type OrderType = 'NORMAL' | 'VIP';

export interface Order {
  id: number;
  type: OrderType;
}

export interface KitchenState {
  /** Always in cooking order: the next order to be picked up is first. */
  pending: Order[];
  nextOrderId: number;
}

export type Action = { type: 'ADD_ORDER'; orderType: OrderType };

export const initialState: KitchenState = { pending: [], nextOrderId: 1001 };

/** Lower number is cooked first. */
const PRIORITY: Record<OrderType, number> = { VIP: 0, NORMAL: 1 };

export function reducer(state: KitchenState, action: Action): KitchenState {
  switch (action.type) {
    case 'ADD_ORDER': {
      const order: Order = { id: state.nextOrderId, type: action.orderType };
      return {
        ...state,
        pending: addToPending(state.pending, order),
        nextOrderId: state.nextOrderId + 1,
      };
    }
  }
}

/**
 * Sorts by priority, then by order number. Order numbers only ever increase, so
 * this puts a new order behind its equals.
 */
function addToPending(pending: Order[], order: Order): Order[] {
  return [...pending, order].sort(
    (a, b) => PRIORITY[a.type] - PRIORITY[b.type] || a.id - b.id,
  );
}
