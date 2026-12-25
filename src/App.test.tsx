import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

beforeEach(() => {
  vi.useFakeTimers();
  render(<App />);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const click = (...names: string[]) =>
  names.forEach((name) => fireEvent.click(screen.getByRole('button', { name })));

const waitSeconds = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));

/** The orders shown in one panel, top to bottom, such as ['Order #1001']. */
const ordersIn = (panel: string) =>
  within(screen.getByRole('region', { name: panel }))
    .queryAllByText(/^Order #/)
    .map((title) => title.textContent.trim());

/** The names of the menu items on the page. */
const menuItems = () =>
  within(screen.getByRole('region', { name: 'Menu items' }))
    .getAllByRole('heading')
    .map((name) => name.textContent);

describe('browsing the menu', () => {
  it('shows every item, or only the chosen category', () => {
    click('Menu');
    expect(menuItems()).toHaveLength(8);
    click('Drinks');
    expect(menuItems()).toEqual(['Iced Latte', 'Chocolate Shake']);
  });
});

describe('ordering from the menu', () => {
  it('sends the cart to the kitchen as one order, then empties it', () => {
    click('Menu', 'Add Classic Burger', 'Add Golden Fries', 'Add Golden Fries', 'Place order');
    expect(ordersIn('PENDING')).toEqual(['Order #1001']);
    expect(screen.getByText('Classic Burger, 2 × Golden Fries')).toBeTruthy();

    click('Menu');
    expect(screen.getByText('0 items')).toBeTruthy();
  });
});

describe('running the kitchen', () => {
  it('shows new orders in PENDING, with VIP orders first', () => {
    click('New Normal Order', 'New VIP Order');
    expect(ordersIn('PENDING')).toEqual(['Order #1002 VIP', 'Order #1001']);
  });

  it('cooks each order for 10 seconds, then starts the next one', () => {
    click('New Normal Order', 'New VIP Order', '+ Bot');
    expect(ordersIn('BOTS')).toEqual(['Order #1002 VIP']);

    waitSeconds(9.9);
    expect(ordersIn('COMPLETE')).toEqual([]);

    waitSeconds(0.1);
    expect(ordersIn('COMPLETE')).toEqual(['Order #1002 VIP']);
    expect(ordersIn('BOTS')).toEqual(['Order #1001']);

    waitSeconds(10);
    expect(ordersIn('COMPLETE')).toEqual(['Order #1001', 'Order #1002 VIP']);
    expect(screen.getByText('IDLE')).toBeTruthy();
  });

  it('returns the order when its bot is removed, and cooks it from the start next time', () => {
    click('New Normal Order', 'New Normal Order', '+ Bot');
    waitSeconds(6);
    click('- Bot');
    expect(ordersIn('PENDING')).toEqual(['Order #1001', 'Order #1002']);

    waitSeconds(10);
    expect(ordersIn('COMPLETE')).toEqual([]);

    click('+ Bot');
    waitSeconds(9.9);
    expect(ordersIn('COMPLETE')).toEqual([]);
    waitSeconds(0.1);
    expect(ordersIn('COMPLETE')).toEqual(['Order #1001']);
  });

  it('keeps cooking while another page is open', () => {
    click('New Normal Order', '+ Bot');
    waitSeconds(4);
    click('Menu');
    waitSeconds(6);
    click('Kitchen');
    expect(ordersIn('COMPLETE')).toEqual(['Order #1001']);
  });
});
