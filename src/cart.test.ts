import { describe, expect, it } from 'vitest';
import { addItem, countItems, removeItem, totalPrice } from './cart';
import { MENU, type OrderLine } from './menu';

const [burger, cheeseburger] = MENU;
const quantities = (cart: OrderLine[]) =>
  cart.map((line) => [line.item.id, line.quantity]);

describe('cart', () => {
  it('adds a new line for a new item, and raises the quantity for a repeat', () => {
    const cart = addItem(addItem(addItem([], burger), cheeseburger), burger);
    expect(quantities(cart)).toEqual([
      ['classic-burger', 2],
      ['double-cheeseburger', 1],
    ]);
  });

  it('lowers the quantity, then drops the line when none are left', () => {
    const two = addItem(addItem([], burger), burger);
    const one = removeItem(two, burger);
    expect(quantities(one)).toEqual([['classic-burger', 1]]);
    expect(removeItem(one, burger)).toEqual([]);
  });

  it('counts items and adds up the price', () => {
    const cart = addItem(addItem(addItem([], burger), burger), cheeseburger);
    expect(countItems(cart)).toBe(3);
    expect(totalPrice(cart)).toBe(1290 * 2 + 1690);
  });
});
