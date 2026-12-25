import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  render(<App />);
});

afterEach(cleanup);

const click = (...names: string[]) =>
  names.forEach((name) => fireEvent.click(screen.getByRole('button', { name })));

/** The orders shown in one panel, top to bottom, such as ['Order #1001']. */
const ordersIn = (panel: string) =>
  within(screen.getByRole('region', { name: panel }))
    .queryAllByText(/^Order #/)
    .map((title) => title.textContent.trim());

describe('running the kitchen', () => {
  it('shows new orders in PENDING, with VIP orders first', () => {
    click('New Normal Order', 'New VIP Order');
    expect(ordersIn('PENDING')).toEqual(['Order #1002 VIP', 'Order #1001']);
  });

  it('moves an order to its bot, and back to PENDING when the bot is removed', () => {
    click('New Normal Order', 'New Normal Order', '+ Bot');
    expect(ordersIn('BOTS')).toEqual(['Order #1001']);
    expect(ordersIn('PENDING')).toEqual(['Order #1002']);

    click('- Bot');
    expect(ordersIn('PENDING')).toEqual(['Order #1001', 'Order #1002']);
  });

  it('shows a bot with nothing to cook as IDLE', () => {
    click('+ Bot');
    expect(screen.getByText('IDLE')).toBeTruthy();
  });
});
