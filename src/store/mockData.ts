import type { Transaction } from '../types';
import { subDays, subMonths, format } from 'date-fns';

const today = new Date();

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 2), 'yyyy-MM-dd'),
    amount: -120.50,
    category: 'Groceries',
    type: 'expense',
    description: 'Whole Foods Market',
  },
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 5), 'yyyy-MM-dd'),
    amount: 3200.00,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
  },
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 6), 'yyyy-MM-dd'),
    amount: -45.00,
    category: 'Entertainment',
    type: 'expense',
    description: 'Netflix Subscription',
  },
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 10), 'yyyy-MM-dd'),
    amount: -1500.00,
    category: 'Housing',
    type: 'expense',
    description: 'Rent Payment',
  },
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 15), 'yyyy-MM-dd'),
    amount: -60.00,
    category: 'Transportation',
    type: 'expense',
    description: 'Uber Rides',
  },
  {
    id: crypto.randomUUID(),
    date: format(subDays(today, 18), 'yyyy-MM-dd'),
    amount: 150.00,
    category: 'Freelance',
    type: 'income',
    description: 'Web Design Project',
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(today, 1), 'yyyy-MM-dd'),
    amount: -110.00,
    category: 'Groceries',
    type: 'expense',
    description: "Trader Joe's",
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(today, 1), 'yyyy-MM-dd'),
    amount: 3200.00,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(subDays(today, 10), 1), 'yyyy-MM-dd'),
    amount: -1500.00,
    category: 'Housing',
    type: 'expense',
    description: 'Rent Payment',
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(subDays(today, 12), 1), 'yyyy-MM-dd'),
    amount: -250.00,
    category: 'Shopping',
    type: 'expense',
    description: 'New Shoes',
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(subDays(today, 18), 1), 'yyyy-MM-dd'),
    amount: -85.00,
    category: 'Utilities',
    type: 'expense',
    description: 'Electric Bill',
  },
  {
    id: crypto.randomUUID(),
    date: format(subMonths(subDays(today, 25), 1), 'yyyy-MM-dd'),
    amount: -120.00,
    category: 'Dining Out',
    type: 'expense',
    description: 'Sushi Dinner',
  }
];
