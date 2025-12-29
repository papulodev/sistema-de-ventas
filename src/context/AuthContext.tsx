import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabase/supabase";
import type { User } from "../types/user.type";
interface AuthContextProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext({
  user: null as User | null,
  loading: true,
});

export function AuthContextProvider({ children }: AuthContextProviderProps) {

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (!mounted) return;
        setUser((data as any)?.user ?? null);
      } catch (err) {
        if (!mounted) return;
        setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      authListener?.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const UserAuth = () => {
  return useContext(AuthContext);
}