import React, { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import ExpenseForm from './pages/ExpenseForm';
import ExpenseList from './pages/ExpenseList';
import { Expense, ExpenseFormData } from './types';
import { fetchExpenses, addExpense, deleteExpense } from './services/expenseService';
import { getSupabase } from './services/supabaseClient';
import {Loader2} from 'lucide-react';
import { Session } from '@supabase/supabase-js';
import {Routes,Route,useNavigate,Navigate} from "react-router-dom";
import { SettingsPage } from './pages/SettingsPage';
import { ProtectedLayout } from './components/ProtectedLayout';
import NotFound from './pages/NotFound';
import { SigninPage } from './pages/SigninPage';
import { SignupPage } from './pages/SignupPage';
import "./App.css";
const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const navigate= useNavigate();
  const isUsingSupabase = !!getSupabase();
  const supabase = getSupabase()!;
  const Logout= ()=> {
    supabase.auth.signOut();
    return <Navigate to="/login" />
  };
  const RegisterAndLogout= ()=> {
   supabase.auth.signOut();
   return <SignupPage />
  };
  // 1. Auth Listener
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setAuthChecking(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthChecking(false);
    });

    // Listen for changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch Expenses (Only if logged in or using local storage fallback)
  useEffect(() => {
    const loadData = async () => {
      if (authChecking) return;
      // If we are requiring auth, don't fetch unless we have a session (or fallback logic applies)
      const supabase = getSupabase();
      if (supabase && !session) return; 

      setLoading(true);
      try {
        const data = await fetchExpenses();
        setExpenses(data);
      } catch (error) {
        console.error("Failed to fetch expenses", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [refreshTrigger, session, authChecking]);



  const handleAddExpense = async (formData: ExpenseFormData) => {
    setSubmitting(true);
    try {
      await addExpense({
        ...formData,
        amount: Number(formData.amount),
      });
      setRefreshTrigger(prev => prev + 1);
      navigate('/');
    } catch (e) {
      alert('Error adding expense');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
        setExpenses(prev => prev.filter(e => e.id !== id));
      } catch (e) {
        alert('Error deleting expense');
      }
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-primary">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }
  // Gate the app behind auth if using Supabase
  // if (isUsingSupabase && !session) {
  //   return <AuthPage />;
  // }
  return (
   <Routes>
      <Route 
        path="/login" 
        element={!session && isUsingSupabase ? <SigninPage /> : <Navigate to="/" replace />} 
      />
  
      <Route element={<ProtectedLayout session={session} isUsingSupabase={isUsingSupabase} />}>
        <Route path="/" element={<Dashboard expenses={expenses} />} />
        <Route 
          path="/add" 
          element={
            <div className="max-w-xl mx-auto">
              <ExpenseForm onSubmit={handleAddExpense} isSubmitting={submitting} />
            </div>
          } 
        />
        <Route 
          path="/list" 
          element={
            <ExpenseList 
              expenses={expenses} 
              onDelete={handleDeleteExpense} 
              isLoading={loading} 
            />
          } 
        />
        <Route 
          path="/settings" 
          element={<SettingsPage session={session} />} 
        />
      </Route>
      <Route path='/logout' element={<Logout />} />
      <Route path='/signup' element={<RegisterAndLogout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;