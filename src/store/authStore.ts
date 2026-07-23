import { create } from "zustand";
import { User, AuthTokens } from "@/types";

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setTokens: (tokens: AuthTokens | null) => void;
  setLoading: (loading: boolean) => void;
  login: (user: User, tokens: AuthTokens) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  tokens: null,
  isLoading: true,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setTokens: (tokens) => {
    console.log("💾 Setting tokens:", tokens);
    set({ tokens });
  },
  setLoading: (isLoading) => set({ isLoading }),
  login: (user, tokens) => {
    console.log("🔐 Login called with tokens:", tokens);
    set({ user, tokens, isAuthenticated: true, isLoading: false });
    // Verify immediately
    setTimeout(() => {
      const state = get();
      console.log("🔍 Post-login state - tokens:", state.tokens ? "EXISTS" : "NULL");
    }, 100);
  },
  logout: () => {
    console.log("🚪 Logout called");
    set({ user: null, tokens: null, isAuthenticated: false, isLoading: false });
  },
  updateUser: (data) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),
}));
