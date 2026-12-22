import { test, expect } from '@playwright/test';
import { canTransition } from '../src/payment-status';

test.describe('payment status lifecycle', () => {
  test('happy path reaches settlement', () => {
    expect(canTransition('initiated', 'validated')).toBe(true);
    expect(canTransition('validated', 'screened')).toBe(true);
    expect(canTransition('screened', 'cleared')).toBe(true);
    expect(canTransition('cleared', 'settled')).toBe(true);
  });
  test('a settled payment can be returned, never rejected', () => {
    expect(canTransition('settled', 'returned')).toBe(true);
    expect(canTransition('settled', 'rejected')).toBe(false);
  });
  test('terminal states do not move (idempotent resubmission must not resurrect a payment)', () => {
    expect(canTransition('rejected', 'validated')).toBe(false);
    expect(canTransition('returned', 'settled')).toBe(false);
  });
});
