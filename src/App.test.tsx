import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { announce } from './announce';
import { App } from './App';
import { LanguageProvider } from './language';

// The test page has no speaker, so this only remembers what was said.
vi.mock('./announce');

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers();
  // The test page can't scroll, so this stands in. It returns a promise, as new browsers do.
  window.scrollTo = vi.fn(async () => {});
  render(<App />, { wrapper: LanguageProvider });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const click = (...names: string[]) =>
  names.forEach((name) => fireEvent.click(screen.getByRole('button', { name })));

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const chooseLanguage = (language: string) =>
  fireEvent.change(screen.getByRole('combobox'), { target: { value: language } });

const waitSeconds = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));

/** The orders shown in one panel, top to bottom, such as ['Order #1001']. */
const ordersIn = (panel: string) =>
  within(screen.getByRole('region', { name: panel }))
    .queryAllByText(/^Order #/)
    .map((title) => title.textContent.trim());

/** The order numbers in one part of the pickup screen, such as ['1001', '1002 VIP']. */
const numbersIn = (part: string) =>
  within(screen.getByRole('region', { name: part }))
    .queryAllByRole('listitem')
    .map((number) => number.textContent.replace('VIP', ' VIP'));

/** The mascot picture on the page, such as '/mascot/asleep.svg'. */
const mascot = () => document.querySelector('.mascot')?.getAttribute('src');

/** The names of the menu items on the page. */
const menuItems = () =>
  within(screen.getByRole('region', { name: 'Menu items' }))
    .getAllByRole('heading')
    .map((name) => name.textContent);

describe('signing in', () => {
  it('opens the menu for the right username and password', () => {
    type('Username', 'customer');
    type('Password', 'demo123');
    click('Sign in');
    expect(screen.getByRole('heading', { name: 'What are you having, Ben?' })).toBeTruthy();
  });

  it('shows an error for a wrong password', () => {
    type('Username', 'customer');
    type('Password', 'wrong');
    click('Sign in');
    expect(screen.getByRole('alert').textContent).toBe('Username or password is incorrect.');
  });

  it('covers the mascot\'s eyes while the password is typed', () => {
    fireEvent.focus(screen.getByLabelText('Password'));
    expect(mascot()).toBe('/mascot/hiding.svg');
    fireEvent.blur(screen.getByLabelText('Password'));
    expect(mascot()).toBe('/mascot/ready.svg');
  });
});

describe('browsing the menu', () => {
  it('shows every item, or only the chosen category', () => {
    click('Customer');
    expect(menuItems()).toHaveLength(8);
    click('Drinks');
    expect(menuItems()).toEqual(['Iced Latte', 'Chocolate Shake']);
  });
});

describe('ordering from the menu', () => {
  it('sends the cart to the kitchen as one order, then empties it', () => {
    click('Manager', 'Menu');
    click('Add Classic Burger', 'Add Golden Fries', 'Add Golden Fries', 'Place order');
    expect(ordersIn('PENDING')).toEqual(['Order #1001']);
    expect(screen.getByText('Classic Burger, 2 × Golden Fries')).toBeTruthy();

    click('Menu');
    expect(screen.getByText('0 items')).toBeTruthy();
  });

  it('opens the next page at its top, not where the menu was scrolled to', () => {
    click('Customer', 'Add Apple Pie');
    vi.mocked(window.scrollTo).mockClear();
    click('Place order');
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it('puts a VIP member ahead of everyone else', () => {
    click('Customer', 'Add Apple Pie', 'Place order', 'Sign out');
    click('VIP member', 'Add Iced Latte', 'Place VIP order', 'Sign out');
    click('Manager');
    expect(ordersIn('PENDING')).toEqual(['Order #1002 VIP', 'Order #1001']);
  });
});

describe('following an order', () => {
  it('shows customers only their own orders, with their place in the queue', () => {
    click('VIP member', 'Add Iced Latte', 'Place VIP order', 'Sign out');
    click('Customer', 'Add Apple Pie', 'Place order');
    expect(ordersIn('PENDING')).toEqual(['Order #1002']);
    expect(screen.getByText('1 ahead')).toBeTruthy();
  });

  it('moves it from COOKING to COMPLETE after 10 seconds', () => {
    click('Manager', '+ Bot', 'Sign out');
    click('Customer', 'Add Apple Pie', 'Place order');
    expect(ordersIn('COOKING')).toEqual(['Order #1001']);
    waitSeconds(10);
    expect(ordersIn('COMPLETE')).toEqual(['Order #1001']);
  });

  it('tells the customer what is happening at every step', () => {
    const news = () => screen.getByRole('status').textContent;

    click('Customer', 'My orders');
    expect(news()).toContain('Nothing ordered yet');

    click('Menu', 'Add Apple Pie', 'Place order');
    expect(news()).toContain('The kitchen is asleep');

    click('Sign out', 'Manager', 'New VIP Order', '+ Bot', 'Sign out', 'Customer', 'My orders');
    expect(news()).toContain('You are in the queue');

    waitSeconds(10);
    expect(news()).toContain('Your food is on the grill');

    waitSeconds(10);
    expect(news()).toContain('Your order is ready');
  });
});

describe('running the kitchen', () => {
  beforeEach(() => click('Manager'));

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

  it('keeps cooking on other pages and after signing out', () => {
    click('New Normal Order', '+ Bot');
    waitSeconds(4);
    click('Menu');
    waitSeconds(3);
    click('Sign out');
    waitSeconds(3);
    click('Manager');
    expect(ordersIn('COMPLETE')).toEqual(['Order #1001']);
  });

  it('shows the order numbers on the pickup screen', () => {
    click('New Normal Order', 'New VIP Order', '+ Bot', 'Pickup');
    expect(numbersIn('Preparing')).toEqual(['1002 VIP', '1001']);
    expect(numbersIn('Ready to collect')).toEqual([]);

    waitSeconds(10);
    expect(numbersIn('Preparing')).toEqual(['1001']);
    expect(numbersIn('Ready to collect')).toEqual(['1002 VIP']);
  });

  it('calls out finished orders on any page, but only while the sound is on', () => {
    click('+ Bot', 'New Normal Order');
    waitSeconds(10);
    expect(announce).not.toHaveBeenCalled();

    click('Pickup', 'Turn on sound', 'Kitchen', 'New Normal Order');
    waitSeconds(10);
    expect(announce).toHaveBeenLastCalledWith('Order 1002 is ready', 'en-US');

    vi.mocked(announce).mockClear();
    click('Pickup', 'Turn off sound', 'Kitchen', 'New Normal Order');
    waitSeconds(10);
    expect(announce).not.toHaveBeenCalled();
  });
});

describe('choosing a language', () => {
  it('changes the words, the food and the voice, and keeps the language after signing out', () => {
    chooseLanguage('ms');
    expect(screen.getByRole('heading', { name: 'Log masuk' })).toBeTruthy();
    expect(document.documentElement.lang).toBe('ms-MY');

    click('Pelanggan', 'Tambah Burger Klasik', 'Buat pesanan', 'Log keluar');
    click('Pengurus', '+ Bot', 'Kaunter', 'Hidupkan bunyi');
    waitSeconds(10);
    expect(announce).toHaveBeenLastCalledWith('Pesanan 1001 sudah siap', 'ms-MY');
  });

  it('changes orders that are already in the kitchen', () => {
    click('Manager', 'Menu', 'Add Golden Fries', 'Place order');
    chooseLanguage('ms');
    expect(screen.getByText('Kentang Goreng')).toBeTruthy();
    expect(screen.getByRole('region', { name: 'MENUNGGU' })).toBeTruthy();
  });
});
