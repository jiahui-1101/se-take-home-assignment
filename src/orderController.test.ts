import { describe, expect, it } from 'vitest';
import { type Action, initialState, type KitchenState, reducer } from './orderController';

const addNormal: Action = { type: 'ADD_ORDER', orderType: 'NORMAL', items: [], customer: 'Ben' };
const addVip: Action = { type: 'ADD_ORDER', orderType: 'VIP', items: [], customer: 'Aisyah' };
const addBot: Action = { type: 'ADD_BOT' };
const removeBot: Action = { type: 'REMOVE_BOT' };
const complete = (botId: number): Action => ({ type: 'COMPLETE_ORDER', botId });

const run = (...actions: Action[]): KitchenState =>
  actions.reduce((state, action) => reducer(state, { ...action, now: 0 }), initialState);

const pendingIds = (state: KitchenState) => state.pending.map((order) => order.id);
const completedIds = (state: KitchenState) => state.completed.map((order) => order.id);
const cookingIds = (state: KitchenState) =>
  state.bots.map((bot) => bot.cooking?.order.id ?? 'IDLE');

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

describe('completing orders', () => {
  it('moves the order to complete and starts the next one', () => {
    const state = run(addNormal, addNormal, addBot, complete(1));
    expect(completedIds(state)).toEqual([1001]);
    expect(cookingIds(state)).toEqual([1002]);
  });

  it('leaves the bot idle when nothing is pending', () => {
    expect(cookingIds(run(addNormal, addBot, complete(1)))).toEqual(['IDLE']);
  });

  it('ignores a bot that is idle or no longer exists', () => {
    expect(completedIds(run(addBot, complete(1)))).toEqual([]);
    expect(completedIds(run(addNormal, addBot, removeBot, complete(1)))).toEqual([]);
  });

  it('records when each order started and finished', () => {
    const waiting = run(addNormal, addNormal);
    const cooking = reducer(waiting, { type: 'ADD_BOT', now: 5_000 });
    const next = reducer(cooking, { type: 'COMPLETE_ORDER', botId: 1, now: 15_000 });
    expect(cooking.bots[0].cooking?.startedAt).toBe(5_000);
    expect(next.completed[0].completedAt).toBe(15_000);
    expect(next.bots[0].cooking?.startedAt).toBe(15_000);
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

  it('hands the returned order to an older bot that is idle', () => {
    const state = run(addNormal, addNormal, addBot, addBot, complete(1), removeBot);
    expect(cookingIds(state)).toEqual([1002]);
    expect(pendingIds(state)).toEqual([]);
  });

  it('does nothing when there are no bots', () => {
    expect(run(removeBot)).toEqual(initialState);
  });
});
