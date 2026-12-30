export type PaymentStatus =
  | 'initiated' | 'validated' | 'screened' | 'cleared' | 'settled' | 'rejected' | 'returned';

  interface Payment
  {
    id : string;
    amount :number;
    currency : string;
    status : PaymentStatus;
  }

 export function isTerminal(status: PaymentStatus):boolean {return status ==="settled" || status ==="rejected" || status ==="returned" }

