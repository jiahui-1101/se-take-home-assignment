import { describe, expect, it } from 'vitest';
import { type Action, initialState, type KitchenState, reducer } from './orderController';

const addNormal: Action = { type: 'ADD_ORDER', orderType: 'NORMAL' };
const addVip: Action = { type: 'ADD_ORDER', orderType: 'VIP' };

const run = (...actions: Action[]): KitchenState => actions.reduce(reducer, initialState);

const pendingIds = (state: KitchenState) => state.pending.map((order) => order.id);

describe('adding orders', () => {
  it('puts new orders in pending with unique, increasing numbers', () => {
    expect(pendingIds(run(addNormal, addNormal, addNormal))).toEqual([1001, 1002, 1003]);
  });

  it('puts a VIP order ahead of normal orders but behind existing VIP orders', () => {
    const state = run(addNormal, addVip, addNormal, addVip);
    expect(pendingIds(state)).toEqual([1002, 1004, 1001, 1003]);
  });
});
