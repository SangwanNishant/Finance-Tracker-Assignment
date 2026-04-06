import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import type { TransactionType } from '../../types';
import { X } from 'lucide-react';
import { format } from 'date-fns';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose }) => {
  const { addTransaction } = useStore();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category || !date) return;
    
    // Amount should be negative for expense and positive for income
    const parsedAmount = Math.abs(parseFloat(amount));
    const finalAmount = type === 'expense' ? -parsedAmount : parsedAmount;

    addTransaction({
      description,
      amount: finalAmount,
      category,
      type,
      date
    });

    // Reset
    setDescription('');
    setAmount('');
    setCategory('');
    setType('expense');
    setDate(format(new Date(), 'yyyy-MM-dd'));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card w-full max-w-md rounded-xl border shadow-lg overflow-hidden translate-y-0 opacity-100 transition-all duration-300">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-lg text-card-foreground">Add Transaction</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <button 
              type="button" 
              onClick={() => setType('expense')}
              className={`py-2 rounded-lg border text-sm font-medium transition-colors ${type === 'expense' ? 'bg-destructive/10 border-destructive/50 text-destructive' : 'bg-background hover:bg-secondary'}`}
            >
              Expense
            </button>
            <button 
              type="button" 
              onClick={() => setType('income')}
              className={`py-2 rounded-lg border text-sm font-medium transition-colors ${type === 'income' ? 'bg-success/10 border-success/50 text-success' : 'bg-background hover:bg-secondary'}`}
            >
              Income
            </button>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">Description</label>
            <input 
              required
              type="text" 
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="e.g. Amazon Purchase"
              className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <input 
                  required
                  type="number" 
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-background border border-input rounded-md pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" 
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Date</label>
              <input 
                required
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" 
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">Category</label>
            <input 
              required
              type="text" 
              value={category}
              onChange={e => setCategory(e.target.value)}
              placeholder="e.g. Groceries, Utilities..."
              className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-primary-foreground font-medium py-2 rounded-lg hover:bg-primary/90 transition-colors mt-2"
          >
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};
