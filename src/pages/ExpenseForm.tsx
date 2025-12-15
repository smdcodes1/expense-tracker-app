import React, { useState } from 'react';
import { ExpenseCategory, ExpenseFormData } from '../types';
import { CATEGORIES, MONTHS } from '../constants';
import { Button, Input, Select, Card } from '../components/ui/UI';
import { PlusCircle, Loader2 } from 'lucide-react';

interface ExpenseFormProps {
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  isSubmitting: boolean;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmit, isSubmitting }) => {
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<ExpenseFormData>({
    title: '',
    amount: '',
    category: ExpenseCategory.FOOD,
    date: today,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;
    
    await onSubmit(formData);
    
    // Reset form but keep date as today for convenience
    setFormData({
      title: '',
      amount: '',
      category: ExpenseCategory.FOOD,
      date: new Date().toISOString().split('T')[0],
    });
  };

  const handleDatePartChange = (part: 'year' | 'month' | 'day', value: string) => {
    const parts = formData.date.split('-');
    // Default to today's parts if split fails
    if (parts.length !== 3) {
      const todayParts = new Date().toISOString().split('T')[0].split('-');
      parts[0] = todayParts[0];
      parts[1] = todayParts[1];
      parts[2] = todayParts[2];
    }

    if (part === 'year') parts[0] = value;
    if (part === 'month') {
        const monthIndex = MONTHS.indexOf(value);
        if (monthIndex >= 0) {
            parts[1] = (monthIndex + 1).toString().padStart(2, '0');
        }
    }
    if (part === 'day') {
        // Allow empty string for typing, otherwise pad
        parts[2] = value.length === 1 ? value.padStart(2, '0') : value;
    }

    setFormData({ ...formData, date: parts.join('-') });
  };

  const getMonthName = () => {
    const parts = formData.date.split('-');
    if (parts.length > 1) {
        const m = parseInt(parts[1]);
        if (!isNaN(m) && m >= 1 && m <= 12) {
            return MONTHS[m - 1];
        }
    }
    return MONTHS[0];
  };

  const getDayValue = () => {
     const parts = formData.date.split('-');
     if (parts.length > 2) {
         return parseInt(parts[2]).toString();
     }
     return '';
  };

  return (
    <Card className="w-full">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <PlusCircle className="w-5 h-5 text-blue-500" />
        Add New Expense
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          placeholder="e.g. Lunch with friends"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Amount (RS)"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
          
          <Select
            label="Category"
            options={CATEGORIES}
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as ExpenseCategory })}
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <div className="flex gap-3">
             <div className="w-24">
                <Input
                  type="number"
                  placeholder="DD"
                  min={1}
                  max={31}
                  value={getDayValue()}
                  onChange={(e) => handleDatePartChange('day', e.target.value)}
                  required
                />
             </div>
             <div className="flex-1">
                <Select
                  options={MONTHS}
                  value={getMonthName()}
                  onChange={(e) => handleDatePartChange('month', e.target.value)}
                />
             </div>
             <div className="w-32">
                <Input
                  type="number"
                  placeholder="YYYY"
                  min={2000}
                  max={2100}
                  value={formData.date.split('-')[0]}
                  onChange={(e) => handleDatePartChange('year', e.target.value)}
                  required
                />
             </div>
          </div>
        </div>

        <Button 
          type="submit" 
          fullWidth 
          disabled={isSubmitting || !formData.title || !formData.amount}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Add Expense'
          )}
        </Button>
      </form>
    </Card>
  );
};

export default ExpenseForm;
