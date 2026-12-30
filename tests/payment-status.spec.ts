import { test, expect } from '@playwright/test';
import { canTransition } from '../src/payment-status';
import {isTerminal} from '../src/payment';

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
  test('terminal states are final', () => {
  expect(isTerminal('settled')).toBe(true);
  expect(isTerminal('rejected')).toBe(true);
  expect(isTerminal('returned')).toBe(true);
  expect(isTerminal('initiated')).toBe(false);
  });
});
