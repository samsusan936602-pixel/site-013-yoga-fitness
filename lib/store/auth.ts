"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  email: string;
  name: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,
      login: async (email, _password) => {
        set({ isLoading: true, error: null });
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password: _password }),
          });
          const data = await res.json();
          if (!res.ok) {
            set({ isLoading: false, error: data.error || "Login failed" });
            return false;
          }
          set({ user: data.user, isLoading: false, error: null });
          return true;
        } catch {
          set({ isLoading: false, error: "Network error" });
          return false;
        }
      },
      register: async (name, email, _password) => {
        set({ isLoading: true, error: null });
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password: _password }),
          });
          const data = await res.json();
          if (!res.ok) {
            set({ isLoading: false, error: data.error || "Registration failed" });
            return false;
          }
          set({ user: data.user, isLoading: false, error: null });
          return true;
        } catch {
          set({ isLoading: false, error: "Network error" });
          return false;
        }
      },
      logout: () => {
        fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        set({ user: null });
      },
      clearError: () => set({ error: null }),
    }),
    { name: "pranam-auth" }
  )
);
