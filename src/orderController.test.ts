import { describe, expect, it } from 'vitest';
import { type Action, initialState, type KitchenState, reducer } from './orderController';

const addNormal: Action = { type: 'ADD_ORDER', orderType: 'NORMAL' };
const addVip: Action = { type: 'ADD_ORDER', orderType: 'VIP' };
const addBot: Action = { type: 'ADD_BOT' };
const removeBot: Action = { type: 'REMOVE_BOT' };

const run = (...actions: Action[]): KitchenState => actions.reduce(reducer, initialState);

const pendingIds = (state: KitchenState) => state.pending.map((order) => order.id);
const cookingIds = (state: KitchenState) => state.bots.map((bot) => bot.cooking?.id ?? 'IDLE');

describe('adding orders', () => {
  it('puts new orders in pending with unique, increasing numbers', () => {
    expect(pendingIds(run(addNormal, addNormal, addNormal))).toEqual([1001, 1002, 1003]);
  });

  it('puts a VIP order ahead of normal orders but behind existing VIP orders', () => {
    const state = run(addNormal, addVip, addNormal, addVip);
    expect(pendingIds(state)).toEqual([1002, 1004, 1001, 1003]);
  });
});

describe('adding bots', () => {
  it('starts cooking the first pending order immediately', () => {
    const state = run(addNormal, addVip, addBot);
    expect(cookingIds(state)).toEqual([1002]);
    expect(pendingIds(state)).toEqual([1001]);
  });

  it('stays idle with no orders, then picks up the next order that comes in', () => {
    expect(cookingIds(run(addBot))).toEqual(['IDLE']);
    expect(cookingIds(run(addBot, addNormal))).toEqual([1001]);
  });

  it('gives each bot one order at a time', () => {
    const state = run(addNormal, addNormal, addNormal, addBot, addBot);
    expect(cookingIds(state)).toEqual([1001, 1002]);
    expect(pendingIds(state)).toEqual([1003]);
  });

  it('does not interrupt a normal order when a VIP order arrives', () => {
    const state = run(addNormal, addBot, addVip);
    expect(cookingIds(state)).toEqual([1001]);
    expect(pendingIds(state)).toEqual([1002]);
  });
});

describe('removing bots', () => {
  it('removes the newest bot and leaves the others cooking', () => {
    const state = run(addNormal, addNormal, addBot, addBot, removeBot);
    expect(state.bots.map((bot) => bot.id)).toEqual([1]);
    expect(cookingIds(state)).toEqual([1001]);
    expect(pendingIds(state)).toEqual([1002]);
  });

  it('returns a normal order to its original position', () => {
    const state = run(addNormal, addBot, addNormal, addVip, removeBot);
    expect(pendingIds(state)).toEqual([1003, 1001, 1002]);
  });

  it('returns a VIP order to its original position', () => {
    const state = run(addVip, addBot, addNormal, addVip, removeBot);
    expect(pendingIds(state)).toEqual([1001, 1003, 1002]);
  });

  it('does nothing when there are no bots', () => {
    expect(run(removeBot)).toEqual(initialState);
  });
});
