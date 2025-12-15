import React from 'react';
import { LayoutDashboard, PlusCircle, List, Settings, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { getSupabase } from '../services/supabaseClient';
import { useNavigate, useLocation } from 'react-router-dom';

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const supabase = getSupabase();

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
   
    }
  };

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label, onClick }: { path?: string; icon: any; label: string, onClick?: () => void }) => (
    <button
      onClick={onClick ? onClick : () => navigate(path!)}
      className={clsx(
        "flex flex-col items-center justify-center w-full py-2 text-xs font-medium transition-colors md:flex-row md:justify-start md:px-4 md:py-3 md:text-sm md:gap-3 md:w-auto md:rounded-lg",
        path && isActive(path)
          ? "text-blue-500 bg-blue-50 md:bg-blue-50" 
          : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
      )}
    >
      <Icon className={clsx("w-6 h-6 mb-1 md:mb-0 md:w-5 md:h-5", path && isActive(path) && "text-blue-500")} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span className="bg-blue-500 text-white p-1 rounded">SW</span> SpendWise
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2 ">
          <NavItem path="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem path="/add" icon={PlusCircle} label="Add Expense" />
          <NavItem path="/list" icon={List} label="Transactions" />
        </nav>
        <div className="p-4 border-t border-gray-100 space-y-2 ">
           <NavItem path="/settings" icon={Settings} label="Settings" />
           {/* <NavItem icon={LogOut} label="Sign Out" onClick={handleLogout} /> */}
           <button onClick={handleLogout} className="flex items-center justify-center p-3 text-gray-500 font-semibold hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 cursor-pointer">
              <LogOut className="w-5 h-5 " />
              <span className='ml-2'>Sign out</span> 
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden sticky top-0 z-20 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">SpendWise</h1>
          <button onClick={handleLogout} className="text-gray-500 hover:text-red-600">
            <LogOut className="w-5 h-5 cursor-pointer" />
          </button>
        </header>
        
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 pb-safe">
        <div className="flex justify-around items-center">
          <NavItem path="/" icon={LayoutDashboard} label="Home" />
          <NavItem path="/add" icon={PlusCircle} label="Add" />
          <NavItem path="/list" icon={List} label="List" />
          <NavItem path="/settings" icon={Settings} label="Config" />
        </div>
      </nav>
    </div>
  );
};