export type PaymentStatus =
  | 'initiated' | 'validated' | 'screened' | 'cleared' | 'settled' | 'rejected' | 'returned';

const ALLOWED: Record<PaymentStatus, PaymentStatus[]> = {
  initiated: ['validated', 'rejected'],
  validated: ['screened', 'rejected'],
  screened: ['cleared', 'rejected'],
  cleared: ['settled', 'returned'],
  settled: ['returned'],
  rejected: [],
  returned: [],
};

/** Reject = refused before settlement. Return = sent back after settlement. They are not interchangeable. */
export function canTransition(from: PaymentStatus, to: PaymentStatus): boolean {
  return ALLOWED[from].includes(to);
}
