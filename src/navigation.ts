import type { Role } from './accounts';

export type Page = 'menu' | 'kitchen';

/** The pages each role can open. The first one opens after signing in. */
export const PAGES: Record<Role, Page[]> = {
  CUSTOMER: ['menu'],
  VIP: ['menu'],
  MANAGER: ['kitchen', 'menu'],
};
