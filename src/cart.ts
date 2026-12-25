import type { MenuItem, OrderLine } from './menu';

/** Adds one of the item. */
export function addItem(cart: OrderLine[], item: MenuItem): OrderLine[] {
  const isInCart = cart.some((line) => line.item.id === item.id);
  if (!isInCart) return [...cart, { item, quantity: 1 }];
  return cart.map((line) =>
    line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

/** Takes away one of the item, and drops the line when none are left. */
export function removeItem(cart: OrderLine[], item: MenuItem): OrderLine[] {
  return cart
    .map((line) =>
      line.item.id === item.id ? { ...line, quantity: line.quantity - 1 } : line,
    )
    .filter((line) => line.quantity > 0);
}

export function countItems(cart: OrderLine[]): number {
  return cart.reduce((count, line) => count + line.quantity, 0);
}

export function totalPrice(cart: OrderLine[]): number {
  return cart.reduce((total, line) => total + line.item.price * line.quantity, 0);
}
