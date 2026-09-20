import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  demoSignIn: (email?: string, name?: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const LOCAL_SESSION_KEY = 'mostar_operator_session';

const createDemoUser = (email: string = 'operator@mostar.ai', name: string = 'Sentinel Operator'): User => ({
  id: 'mo-operator-' + Math.random().toString(36).substring(2, 9),
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: { full_name: name, clearance: 'Alpha-4 Sentinel', role: 'Sentinel Operator' },
  aud: 'authenticated',
  confirmation_sent_at: new Date().toISOString(),
  recovery_sent_at: '',
  email_change_sent_at: '',
  new_email: '',
  invited_at: '',
  action_link: '',
  email,
  phone: '',
  created_at: new Date().toISOString(),
  confirmed_at: new Date().toISOString(),
  email_confirmed_at: new Date().toISOString(),
  phone_confirmed_at: '',
  last_sign_in_at: new Date().toISOString(),
  role: 'authenticated',
  updated_at: new Date().toISOString(),
  identities: [],
  factors: [],
});

const createDemoSession = (user: User): Session => ({
  access_token: 'mo-operator-jwt-' + Date.now(),
  token_type: 'bearer',
  expires_in: 86400,
  refresh_token: 'mo-operator-refresh-' + Date.now(),
  user,
});

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local demo session first if available
    try {
      const stored = localStorage.getItem(LOCAL_SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.user && parsed?.session) {
          setUser(parsed.user);
          setSession(parsed.session);
          setLoading(false);
        }
      }
    } catch {
      // ignore JSON parse errors
    }

    // Set up Supabase auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session) {
          setSession(session);
          setUser(session?.user ?? null);
          try {
            localStorage.removeItem(LOCAL_SESSION_KEY);
          } catch (e) {
            console.debug('Failed to remove local session:', e);
          }
        }
        setLoading(false);
      }
    );

    // Check existing Supabase session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setSession(session);
        setUser(session?.user ?? null);
      }
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const demoSignIn = async (email: string = 'operator@mostar.ai', name: string = 'Sentinel Operator') => {
    const demoUser = createDemoUser(email, name);
    const demoSession = createDemoSession(demoUser);
    setUser(demoUser);
    setSession(demoSession);
    try {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ user: demoUser, session: demoSession }));
    } catch (e) {
      console.warn('Could not store demo session:', e);
    }
    return { error: null };
  };

  const signUp = async (email: string, password: string) => {
    const hasLiveSupabase = Boolean(
      import.meta.env.VITE_SUPABASE_URL &&
      !import.meta.env.VITE_SUPABASE_URL.includes('placeholder.supabase.co')
    );

    if (!hasLiveSupabase) {
      return demoSignIn(email, email.split('@')[0] || 'Sentinel Operator');
    }

    const redirectUrl = `${window.location.origin}/`;
    
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
        },
      });
      if (error) {
        return { error: error as Error | null };
      }
      return { error: null };
    } catch {
      // Fallback to local session
      return demoSignIn(email, email.split('@')[0] || 'Sentinel Operator');
    }
  };

  const signIn = async (email: string, password: string) => {
    const hasLiveSupabase = Boolean(
      import.meta.env.VITE_SUPABASE_URL &&
      !import.meta.env.VITE_SUPABASE_URL.includes('placeholder.supabase.co')
    );

    if (!hasLiveSupabase) {
      return demoSignIn(email, email.split('@')[0] || 'Sentinel Operator');
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        return { error: error as Error | null };
      }
      return { error: null };
    } catch {
      return demoSignIn(email, email.split('@')[0] || 'Sentinel Operator');
    }
  };

  const signInWithGoogle = async () => {
    const hasLiveSupabase = Boolean(
      import.meta.env.VITE_SUPABASE_URL &&
      !import.meta.env.VITE_SUPABASE_URL.includes('placeholder.supabase.co')
    );

    if (!hasLiveSupabase) {
      return demoSignIn('google.operator@mostar.ai', 'Google Sentinel Operator');
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      return { error: error as Error | null };
    } catch {
      return demoSignIn('google.operator@mostar.ai', 'Google Sentinel Operator');
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    } catch (e) {
      console.debug('Failed to clear local session:', e);
    }
    setUser(null);
    setSession(null);
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.debug('Failed to sign out of Supabase:', e);
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    demoSignIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
