import { expect, it } from 'vitest';
import { findAccount } from './accounts';

it('finds the account when the username and password match', () => {
  expect(findAccount('vip', 'demo123')?.role).toBe('VIP');
  expect(findAccount(' Manager ', 'demo123')?.role).toBe('MANAGER');
});

it('rejects a wrong password or an unknown username', () => {
  expect(findAccount('vip', 'wrong')).toBeUndefined();
  expect(findAccount('nobody', 'demo123')).toBeUndefined();
});
