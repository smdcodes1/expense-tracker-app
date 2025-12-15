import React, { useState } from 'react';
import { Card, Input, Button } from '../components/ui/UI';
import { Database, AlertTriangle, Copy, Check } from 'lucide-react';
import { Session } from '@supabase/supabase-js';
import { initSupabase, getSupabase, clearSupabaseConfig } from '../services/supabaseClient';

interface SettingsPageProps {
    session: Session | null;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ session }) => {
    const [sbUrl, setSbUrl] = useState('');
    const [sbKey, setSbKey] = useState('');
    const [copied, setCopied] = useState(false);
    
    const isUsingSupabase = !!getSupabase();

    const handleSaveConfig = () => {
        if (!sbUrl || !sbKey) return;
        initSupabase(sbUrl, sbKey);
        // Reload to apply new config and restart auth flow
        window.location.reload();
    };

    const sqlCode = `-- 1. Create the expenses table
create table expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  amount numeric not null,
  category text not null,
  date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table expenses enable row level security;

-- 3. Create Policies
create policy "Users can view own expenses" 
  on expenses for select 
  using ( auth.uid() = user_id );

create policy "Users can insert own expenses" 
  on expenses for insert 
  with check ( auth.uid() = user_id );

create policy "Users can update own expenses" 
  on expenses for update
  using ( auth.uid() = user_id );

create policy "Users can delete own expenses" 
  on expenses for delete 
  using ( auth.uid() = user_id );

-- 4. Create Index
create index expenses_user_id_idx on expenses (user_id);`;

    const handleCopySql = () => {
        navigator.clipboard.writeText(sqlCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-xl mx-auto space-y-6">
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-50 rounded-full">
                        <Database className="w-6 h-6 text-blue-500" />
                    </div>
                    <h2 className="text-lg font-semibold">Data Storage Settings</h2>
                </div>

                {!isUsingSupabase ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                        <div className="text-sm text-yellow-800">
                            <strong>Currently using Local Storage (Demo Mode).</strong>
                            <p className="mt-1">Data is stored in your browser and will be lost if you clear cache. Connect Supabase for permanent cloud storage.</p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-green-800 font-medium">✅ Connected to Supabase</p>
                        <p className="text-xs text-green-700 mt-1">Logged in as {session?.user.email}</p>
                    </div>
                )}

                <div className="space-y-4">
                    <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                        <p className="font-medium mb-1">Current Configuration:</p>
                        <p className="break-all text-xs text-gray-400">URL: {localStorage.getItem('spendwise_sb_url') || 'Using Defaults'}</p>
                    </div>

                    <h3 className="text-sm font-medium text-gray-700 pt-2">Override Credentials (Optional)</h3>
                    <Input
                        label="Supabase URL"
                        value={sbUrl}
                        onChange={(e) => setSbUrl(e.target.value)}
                        placeholder="https://your-project.supabase.co"
                    />
                    <Input
                        label="Supabase Anon Key"
                        value={sbKey}
                        onChange={(e) => setSbKey(e.target.value)}
                        type="password"
                        placeholder="your-anon-key"
                    />
                    <div className="pt-2 flex gap-3">
                        <Button onClick={handleSaveConfig} disabled={!sbUrl || !sbKey}>
                            Update Connection
                        </Button>
                        {isUsingSupabase && (
                            <Button variant="danger" onClick={clearSupabaseConfig}>
                                Reset to Defaults
                            </Button>
                        )}
                    </div>
                </div>
            </Card>

            <div className="text-sm text-gray-500 space-y-2">
                <div className="flex items-center justify-between">
                    <p className="font-medium">Database Schema (Required):</p>
                    <button
                        onClick={handleCopySql}
                        className="flex items-center gap-1 text-xs font-medium text-primary hover:text-blue-600 transition-colors"
                    >
                        {copied ? <Check className="w-3 h-3 " /> : <Copy className="w-3 h-3 " />}
                        {copied ? 'Copied!' : 'Copy SQL'}
                    </button>
                </div>
                <p>Run this in the Supabase <a href="https://supabase.com/dashboard/project/_/sql" target="_blank" rel="noopener noreferrer" className="text-primary underline">SQL Editor</a>:</p>
                <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono leading-relaxed">
                    {sqlCode}
                </pre>
            </div>
        </div>
    );
};