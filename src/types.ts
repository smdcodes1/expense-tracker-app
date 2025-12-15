export enum ExpenseCategory {
  FOOD = 'Food',
  TRAVEL = 'Travel',
  OUTING = 'Outing',
  GROCERY = 'Grocery',
  SHOPPING = 'Shopping',
  OTHERS = 'Others',
}

export interface Expense {
  id: string;
  user_id?: string; // Foreign key to auth.users
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO Date string YYYY-MM-DD
  created_at?: string;
}

export interface ChartDataPoint {
  month: string;
  total: number;
}

export interface ExpenseFormData {
  title: string;
  amount: string; // Keep as string for input handling
  category: ExpenseCategory;
  date: string;
}
