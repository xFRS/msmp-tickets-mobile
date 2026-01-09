import { create } from "zustand";
import type { AuthSession, UserRole } from "@/types";
import * as authService from "@/services/auth";

interface AuthState {
  session: AuthSession | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  initialize: () => Promise<void>;
  signIn: () => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  setSession: (session: AuthSession | null) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  isLoading: true,
  isAuthenticated: false,

  // Initialize auth state on app start
  initialize: async () => {
    set({ isLoading: true });

    try {
      const isAuth = await authService.isAuthenticated();

      if (isAuth) {
        const session = await authService.getSession();
        set({
          session,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({
          session: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error("Auth initialization error:", error);
      set({
        session: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  // Sign in with Microsoft
  signIn: async () => {
    set({ isLoading: true });

    const result = await authService.signIn();

    if (result.success) {
      const session = await authService.getSession();
      set({
        session,
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      set({ isLoading: false });
    }

    return result;
  },

  // Sign out
  signOut: async () => {
    set({ isLoading: true });

    await authService.signOut();

    set({
      session: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  // Set session manually
  setSession: (session) => {
    set({
      session,
      isAuthenticated: !!session,
    });
  },
}));

// Selectors
export const useUser = () => useAuthStore((state) => state.session?.user);
export const useUserRole = () =>
  useAuthStore((state) => state.session?.user?.role);
export const useIsAdmin = () =>
  useAuthStore((state) => state.session?.user?.role === "ADMIN");
export const useIsAuthenticated = () =>
  useAuthStore((state) => state.isAuthenticated);
export const useIsAuthLoading = () => useAuthStore((state) => state.isLoading);
