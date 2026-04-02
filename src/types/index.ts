export type Role = 'admin' | 'viewer';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  category: string;
  amount: number;
  type: TransactionType;
  description: string;
}

export interface FinanceState {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  filterType: 'all' | 'income' | 'expense';
  sortBy: 'date' | 'amount';
}
