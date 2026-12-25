import type { Role } from './accounts';

export type Page = 'menu' | 'orders' | 'kitchen' | 'pickup';

/** The pages each role can open. The first one opens after signing in. */
export const PAGES: Record<Role, Page[]> = {
  CUSTOMER: ['menu', 'orders'],
  VIP: ['menu', 'orders'],
  MANAGER: ['kitchen', 'pickup', 'menu'],
};
