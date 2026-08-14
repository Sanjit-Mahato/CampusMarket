import React, { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import type { Listing, User, WantedRequest } from '../types';
import { mockListings, mockWantedRequests, mockUser } from './mockData';
import {
  supabase,
  IS_SUPABASE_CONFIGURED,
  mapSupabaseUser,
  fetchRemoteListings,
  insertRemoteListing,
  updateRemoteListing,
  deleteRemoteListing,
  fetchRemoteWanted,
  insertRemoteWanted,
  deleteRemoteWanted,
} from './supabase';

/* ------------------------------------------------------------------ */
/* Toast system                                                        */
/* ------------------------------------------------------------------ */
export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

/* ------------------------------------------------------------------ */
/* State shape                                                         */
/* ------------------------------------------------------------------ */
interface AppState {
  listings: Listing[];
  wantedRequests: WantedRequest[];
  user: User | null;
  isAuthenticated: boolean;
  toasts: Toast[];
  isSupabaseConfigured: boolean;
  isSyncing: boolean;
}

type Action =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LISTINGS'; payload: Listing[] }
  | { type: 'ADD_LISTING'; payload: Listing }
  | { type: 'UPDATE_LISTING'; payload: Listing }
  | { type: 'DELETE_LISTING'; payload: string }
  | { type: 'SET_WANTED'; payload: WantedRequest[] }
  | { type: 'ADD_WANTED'; payload: WantedRequest }
  | { type: 'DELETE_WANTED'; payload: string }
  | { type: 'ADD_TOAST'; payload: Toast }
  | { type: 'REMOVE_TOAST'; payload: string }
  | { type: 'SET_SYNCING'; payload: boolean }
  | { type: 'LOGOUT' };

/* ------------------------------------------------------------------ */
/* Reducer                                                             */
/* ------------------------------------------------------------------ */
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload };
    case 'SET_LISTINGS':
      return { ...state, listings: action.payload };
    case 'ADD_LISTING':
      return { ...state, listings: [action.payload, ...state.listings] };
    case 'UPDATE_LISTING':
      return {
        ...state,
        listings: state.listings.map((l) =>
          l.id === action.payload.id ? action.payload : l
        ),
      };
    case 'DELETE_LISTING':
      return { ...state, listings: state.listings.filter((l) => l.id !== action.payload) };
    case 'SET_WANTED':
      return { ...state, wantedRequests: action.payload };
    case 'ADD_WANTED':
      return { ...state, wantedRequests: [action.payload, ...state.wantedRequests] };
    case 'DELETE_WANTED':
      return { ...state, wantedRequests: state.wantedRequests.filter((w) => w.id !== action.payload) };
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.payload) };
    case 'SET_SYNCING':
      return { ...state, isSyncing: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false };
    default:
      return state;
  }
}

/* ------------------------------------------------------------------ */
/* Persistence helpers                                                 */
/* ------------------------------------------------------------------ */
function loadPersistedState(): Partial<AppState> {
  try {
    const raw = localStorage.getItem('campusmarket_state');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        listings: parsed.listings ?? mockListings,
        wantedRequests: parsed.wantedRequests ?? mockWantedRequests,
        user: parsed.user ?? null,
        isAuthenticated: !!parsed.user,
      };
    }
  } catch { /* ignore */ }
  return {};
}

function persistState(state: AppState) {
  try {
    localStorage.setItem(
      'campusmarket_state',
      JSON.stringify({
        listings: state.listings,
        wantedRequests: state.wantedRequests,
        user: state.user,
      })
    );
  } catch { /* ignore */ }
}

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */
interface AppContextType extends AppState {
  dispatch: React.Dispatch<Action>;
  addListing: (listing: Listing) => Promise<void>;
  updateListing: (listing: Listing) => Promise<void>;
  deleteListing: (id: string) => Promise<void>;
  addWantedRequest: (request: WantedRequest) => Promise<void>;
  deleteWantedRequest: (id: string) => Promise<void>;
  login: (user: User) => void;
  loginAsMock: () => void;
  signUpWithEmail: (email: string, password: string, name: string, campus?: string) => Promise<{ error?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signInWithMagicLink: (email: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  refreshRemoteData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

const initialState: AppState = {
  listings: mockListings,
  wantedRequests: mockWantedRequests,
  user: null,
  isAuthenticated: false,
  toasts: [],
  isSupabaseConfigured: IS_SUPABASE_CONFIGURED,
  isSyncing: false,
  ...loadPersistedState(),
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'success') => {
      const id = crypto.randomUUID();
      dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
      setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 4500);
    },
    []
  );

  // Persist on every dispatch
  useEffect(() => {
    persistState(state);
  }, [state.listings, state.wantedRequests, state.user]);

  // Sync Remote Listings & Wanted Requests
  const refreshRemoteData = useCallback(async () => {
    if (!supabase) return;
    dispatch({ type: 'SET_SYNCING', payload: true });
    try {
      const [remoteListings, remoteWanted] = await Promise.all([
        fetchRemoteListings(),
        fetchRemoteWanted(),
      ]);

      if (remoteListings && remoteListings.length > 0) {
        dispatch({ type: 'SET_LISTINGS', payload: remoteListings });
      }
      if (remoteWanted && remoteWanted.length > 0) {
        dispatch({ type: 'SET_WANTED', payload: remoteWanted });
      }
    } finally {
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  }, []);

  // Initialize Supabase Auth Listener
  useEffect(() => {
    if (!supabase) {
      return;
    }

    // Check existing Supabase session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const mapped = mapSupabaseUser(session.user);
        dispatch({ type: 'SET_USER', payload: mapped });
      }
    });

    // Listen to auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const mapped = mapSupabaseUser(session.user);
        dispatch({ type: 'SET_USER', payload: mapped });
      } else if (!localStorage.getItem('campusmarket_state')?.includes('"user"')) {
        dispatch({ type: 'SET_USER', payload: null });
      }
    });

    // Try initial remote data fetch
    refreshRemoteData();

    return () => {
      subscription.unsubscribe();
    };
  }, [refreshRemoteData]);

  const addListing = useCallback(
    async (listing: Listing) => {
      dispatch({ type: 'ADD_LISTING', payload: listing });
      showToast('Listing published successfully!');
      if (supabase) {
        await insertRemoteListing(listing);
      }
    },
    [showToast]
  );

  const updateListing = useCallback(
    async (listing: Listing) => {
      dispatch({ type: 'UPDATE_LISTING', payload: listing });
      showToast('Listing updated.');
      if (supabase) {
        await updateRemoteListing(listing);
      }
    },
    [showToast]
  );

  const deleteListing = useCallback(
    async (id: string) => {
      dispatch({ type: 'DELETE_LISTING', payload: id });
      showToast('Listing removed.', 'info');
      if (supabase) {
        await deleteRemoteListing(id);
      }
    },
    [showToast]
  );

  const addWantedRequest = useCallback(
    async (request: WantedRequest) => {
      dispatch({ type: 'ADD_WANTED', payload: request });
      showToast('Wanted request posted!');
      if (supabase) {
        await insertRemoteWanted(request);
      }
    },
    [showToast]
  );

  const deleteWantedRequest = useCallback(
    async (id: string) => {
      dispatch({ type: 'DELETE_WANTED', payload: id });
      showToast('Request removed.', 'info');
      if (supabase) {
        await deleteRemoteWanted(id);
      }
    },
    [showToast]
  );

  const login = useCallback(
    (user: User) => {
      dispatch({ type: 'SET_USER', payload: user });
      showToast(`Welcome back, ${user.name}!`);
    },
    [showToast]
  );

  const loginAsMock = useCallback(() => {
    dispatch({ type: 'SET_USER', payload: mockUser });
    showToast(`Signed in as demo student (${mockUser.name})!`);
  }, [showToast]);

  const signUpWithEmail = useCallback(
    async (email: string, password: string, name: string, campus?: string) => {
      if (!supabase) {
        const demoUser: User = {
          id: crypto.randomUUID(),
          name,
          email,
          campus: campus || 'Main Campus',
        };
        dispatch({ type: 'SET_USER', payload: demoUser });
        showToast(`Account created! Welcome, ${name}.`);
        return {};
      }

      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              campus: campus || 'Main Campus',
            },
          },
        });

        if (error) return { error: error.message };

        if (data.user) {
          const mapped = mapSupabaseUser(data.user);
          // If email confirmation is required by Supabase
          if (data.session) {
            dispatch({ type: 'SET_USER', payload: mapped });
            showToast(`Welcome to CampusMarket, ${name}!`);
          } else {
            showToast('Account created! Please check your email to confirm if required, or sign in now.', 'info');
          }
        }
        return {};
      } catch (err: any) {
        return { error: err?.message || 'Failed to sign up.' };
      }
    },
    [showToast]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      if (!supabase) {
        const demoUser: User = {
          id: crypto.randomUUID(),
          name: email.split('@')[0] || 'Campus Student',
          email,
        };
        dispatch({ type: 'SET_USER', payload: demoUser });
        showToast(`Welcome back, ${demoUser.name}!`);
        return {};
      }

      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) return { error: error.message };

        if (data.user) {
          const mapped = mapSupabaseUser(data.user);
          dispatch({ type: 'SET_USER', payload: mapped });
          showToast(`Welcome back, ${mapped.name}!`);
        }
        return {};
      } catch (err: any) {
        return { error: err?.message || 'Sign in failed.' };
      }
    },
    [showToast]
  );

  const signInWithMagicLink = useCallback(
    async (email: string) => {
      if (!supabase) {
        showToast('Magic link simulated for demo mode.', 'info');
        return {};
      }

      try {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: window.location.origin + '/dashboard',
          },
        });

        if (error) return { error: error.message };

        showToast('✨ Magic sign-in link sent to your email!', 'success');
        return {};
      } catch (err: any) {
        return { error: err?.message || 'Failed to send magic link.' };
      }
    },
    [showToast]
  );

  const logout = useCallback(async () => {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch { /* ignore */ }
    }
    dispatch({ type: 'LOGOUT' });
    showToast('Signed out successfully.', 'info');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        dispatch,
        addListing,
        updateListing,
        deleteListing,
        addWantedRequest,
        deleteWantedRequest,
        login,
        loginAsMock,
        signUpWithEmail,
        signInWithEmail,
        signInWithMagicLink,
        logout,
        showToast,
        refreshRemoteData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

