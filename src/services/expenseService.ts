import { Expense } from '../types';
import { getSupabase } from './supabaseClient';

export const fetchExpenses = async (): Promise<Expense[]> => {
  const supabase = getSupabase();

    // Check if we have an authenticated user
  const { data: { session } } = supabase ? await supabase.auth.getSession() : { data: { session: null } };

  if (supabase && session) {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false });
    // Note: We rely on RLS (Row Level Security) on the backend to filter by user
    // or we could add .eq('user_id', session.user.id) here if RLS isn't set up yet,
    // but standard practice is RLS.

    if (error) {
      console.error('Error fetching from Supabase:', error);
      throw error;
    }
    return data as Expense[];
  }
  return new Promise(() => setTimeout(() => {}, 3000));
};

export const addExpense = async (expense: Omit<Expense, 'id' | 'created_at'>): Promise<Expense> => {
  const supabase = getSupabase();
  const { data: { session } } = supabase ? await supabase.auth.getSession() : { data: { session: null } };

  if (supabase && session) {
    // Attach user_id to the expense
    const payload = {
      ...expense,
      user_id: session.user.id
    };

    const { data, error } = await supabase
      .from('expenses')
      .insert([payload])
      .select()
      .single();

    if (error) {
      console.error('Error adding to Supabase:', error);
      throw error;
    }
    return data as Expense;
  }
  return new Promise(() => setTimeout(() => {}, 3000));
};

export const deleteExpense = async (id: string): Promise<void> => {
  const supabase = getSupabase();
  const { data: { session } } = supabase ? await supabase.auth.getSession() : { data: { session: null } };

  if (supabase && session) {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting from Supabase:', error);
      throw error;
    }
  }

};
