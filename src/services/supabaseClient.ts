import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Provided credentials
const DEFAULT_URL = 'https://jbvavioydkwtjzlatbue.supabase.co';
const DEFAULT_KEY = 'sb_publishable_7kubbOHg6nTsGB0j9QerLQ_erneDihd';

// const getEnv = (key: string) => {
//   try {
//     // @ts-ignore
//     return process.env[key];
//   } catch {
//     return null;
//   }
// };

let supabaseInstance: SupabaseClient | null = null;

export const initSupabase = (url: string, key: string) => {
  supabaseInstance = createClient(url, key);
  localStorage.setItem('spendwise_sb_url', url);
  localStorage.setItem('spendwise_sb_key', key);
};

export const getSupabase = (): SupabaseClient | null => {
  if (supabaseInstance) return supabaseInstance;

  // 1. Try LocalStorage (user overrides)
  const storedUrl = localStorage.getItem('spendwise_sb_url');
  const storedKey = localStorage.getItem('spendwise_sb_key');
  
  // 2. Try Environment variables
  // const envUrl = getEnv('VITE_SUPABASE_URL');
  // const envKey = getEnv('VITE_SUPABASE_ANON_KEY');

  // 3. Use Defaults (Hardcoded provided credentials)
  const finalUrl = storedUrl || DEFAULT_URL;
  const finalKey = storedKey || DEFAULT_KEY;

  if (finalUrl && finalKey) {
    supabaseInstance = createClient(finalUrl, finalKey);
    return supabaseInstance;
  }

  return null;
};

export const clearSupabaseConfig = () => {
  localStorage.removeItem('spendwise_sb_url');
  localStorage.removeItem('spendwise_sb_key');
  supabaseInstance = null;
  // We reload to force the defaults or clean state
  window.location.reload();
};
