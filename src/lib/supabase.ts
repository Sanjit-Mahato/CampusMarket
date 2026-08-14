import { createClient, type User as SupabaseAuthUser } from '@supabase/supabase-js';
import type { Listing, User, WantedRequest } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const IS_SUPABASE_CONFIGURED = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = IS_SUPABASE_CONFIGURED
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// Helper to map Supabase User to App User
export function mapSupabaseUser(sbUser: SupabaseAuthUser): User {
  const metadata = sbUser.user_metadata || {};
  return {
    id: sbUser.id,
    email: sbUser.email || '',
    name: metadata.full_name || metadata.name || sbUser.email?.split('@')[0] || 'Campus Student',
    campus: metadata.campus || 'Main Campus',
    avatar_url: metadata.avatar_url || undefined,
  };
}

/* =========================================================================
   Supabase Database Sync Helpers (with graceful offline/table-missing fallback)
   ========================================================================= */

export async function fetchRemoteListings(): Promise<Listing[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase listings fetch note:', error.message);
      return null;
    }
    return (data as Listing[]) || [];
  } catch (err) {
    console.warn('Supabase fetchListings error:', err);
    return null;
  }
}

export async function insertRemoteListing(listing: Listing): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('listings').insert([listing]);
    if (error) {
      console.warn('Supabase insert listing error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase insert listing exception:', err);
    return false;
  }
}

export async function updateRemoteListing(listing: Listing): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from('listings')
      .update(listing)
      .eq('id', listing.id);
    if (error) {
      console.warn('Supabase update listing error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase update listing exception:', err);
    return false;
  }
}

export async function deleteRemoteListing(id: string): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('listings').delete().eq('id', id);
    if (error) {
      console.warn('Supabase delete listing error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase delete listing exception:', err);
    return false;
  }
}

export async function fetchRemoteWanted(): Promise<WantedRequest[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('wanted_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase wanted_requests fetch note:', error.message);
      return null;
    }
    return (data as WantedRequest[]) || [];
  } catch (err) {
    console.warn('Supabase fetchWanted error:', err);
    return null;
  }
}

export async function insertRemoteWanted(req: WantedRequest): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('wanted_requests').insert([req]);
    if (error) {
      console.warn('Supabase insert wanted error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase insert wanted exception:', err);
    return false;
  }
}

export async function deleteRemoteWanted(id: string): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('wanted_requests').delete().eq('id', id);
    if (error) {
      console.warn('Supabase delete wanted error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase delete wanted exception:', err);
    return false;
  }
}

export const SUPABASE_SQL_SCHEMA = `-- Run this in your Supabase SQL Editor to enable real persistent cloud storage!

CREATE TABLE IF NOT EXISTS public.listings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  isbn TEXT,
  condition TEXT NOT NULL,
  price NUMERIC NOT NULL,
  tags TEXT[] DEFAULT '{}',
  description TEXT NOT NULL,
  image_url TEXT,
  seller_id TEXT NOT NULL,
  seller_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'available'
);

CREATE TABLE IF NOT EXISTS public.wanted_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  title TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable public read & write policies for campus exchange
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wanted_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read listings" ON public.listings FOR SELECT USING (true);
CREATE POLICY "Allow public insert listings" ON public.listings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update listings" ON public.listings FOR UPDATE USING (true);
CREATE POLICY "Allow public delete listings" ON public.listings FOR DELETE USING (true);

CREATE POLICY "Allow public read wanted" ON public.wanted_requests FOR SELECT USING (true);
CREATE POLICY "Allow public insert wanted" ON public.wanted_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete wanted" ON public.wanted_requests FOR DELETE USING (true);
`;

