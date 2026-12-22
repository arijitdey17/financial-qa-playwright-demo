import { test, expect } from '@playwright/test';
import { isValidIban } from '../src/iban';

test.describe('IBAN validation', () => {
  test('accepts a valid Dutch IBAN, with or without spaces', () => {
    expect(isValidIban('NL91ABNA0417164300')).toBe(true);
    expect(isValidIban('NL91 ABNA 0417 1643 00')).toBe(true);
  });
  test('rejects a corrupted checksum (one digit changed)', () => {
    expect(isValidIban('NL91ABNA0417164301')).toBe(false);
  });
  test('rejects malformed input instead of throwing', () => {
    for (const bad of ['', 'NL91', '1234', 'NL91ABNA041716430!']) {
      expect(isValidIban(bad)).toBe(false);
    }
  });
});
