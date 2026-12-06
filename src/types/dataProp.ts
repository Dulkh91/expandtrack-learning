export interface DataProp{
  id: number;
  note: string;
  category: string;
  type: TransactionType;
  amountCents: number
}

export type TransactionType = 'income' | 'expense';