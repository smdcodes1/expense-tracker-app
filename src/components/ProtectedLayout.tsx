import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import { Layout } from './Layout';

interface ProtectedLayoutProps {
  session: Session | null;
  isUsingSupabase: boolean;
}

export const ProtectedLayout: React.FC<ProtectedLayoutProps> = ({ session, isUsingSupabase }) => {
  if (isUsingSupabase && !session) {
    return <Navigate to="/login" replace />;
  }
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};