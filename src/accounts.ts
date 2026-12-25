export type Role = 'CUSTOMER' | 'VIP' | 'MANAGER';

export interface Account {
  username: string;
  password: string;
  name: string;
  role: Role;
}

/**
 * Demo accounts only. This prototype has no backend, so anyone can read these in
 * the page's code. A real app would check passwords on a server.
 */
export const DEMO_ACCOUNTS: Account[] = [
  { username: 'customer', password: 'demo123', name: 'Ben', role: 'CUSTOMER' },
  { username: 'vip', password: 'demo123', name: 'Aisyah', role: 'VIP' },
  { username: 'manager', password: 'demo123', name: 'Mei', role: 'MANAGER' },
];

export const ROLE_NAMES: Record<Role, string> = {
  CUSTOMER: 'Customer',
  VIP: 'VIP member',
  MANAGER: 'Manager',
};

/** Returns the matching account, or undefined when the details are wrong. */
export function findAccount(username: string, password: string): Account | undefined {
  return DEMO_ACCOUNTS.find(
    (account) =>
      account.username === username.trim().toLowerCase() && account.password === password,
  );
}
