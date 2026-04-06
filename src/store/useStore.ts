import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GlobalState } from '../types';
import { MOCK_TRANSACTIONS } from './mockData';

export const useStore = create<GlobalState>()(
  persist(
    (set) => ({
      transactions: MOCK_TRANSACTIONS,
      role: 'VIEWER',
      theme: 'light',
      
      addTransaction: (tx) => set((state) => ({
        transactions: [{ ...tx, id: crypto.randomUUID() }, ...state.transactions]
      })),
      
      updateTransaction: (id, updatedTx) => set((state) => ({
        transactions: state.transactions.map(tx => 
          tx.id === id ? { ...tx, ...updatedTx } : tx
        )
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(tx => tx.id !== id)
      })),
      
      setRole: (role) => set({ role }),
      
      setTheme: (theme) => set({ theme }),
      
      toggleTheme: () => set((state) => {
        const newTheme = state.theme === 'light' ? 'dark' : 'light';
        return { theme: newTheme };
      }),
    }),
    {
      name: 'zovryn-finance-store', // LocalStorage key
    }
  )
);
