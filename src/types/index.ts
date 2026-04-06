export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // ISO format or YYYY-MM-DD
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'ADMIN' | 'VIEWER';
export type Theme = 'light' | 'dark';

export interface GlobalState {
  transactions: Transaction[];
  role: Role;
  theme: Theme;
  
  // Actions
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, updatedTx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}
