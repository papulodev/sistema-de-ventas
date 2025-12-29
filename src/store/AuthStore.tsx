import { create } from "zustand";
import { supabase } from "../supabase/supabase";

interface AuthStore {
  loginOut: () => Promise<void>;
  singIn: (email: string, password: string) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  loginOut: async () => {
    await supabase.auth.signOut();
  },
  singIn: async (email: string, password: string) => {
    try {
      await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
    } catch (error) {
      console.error('Error signing in:', error);
    }
  }
}))