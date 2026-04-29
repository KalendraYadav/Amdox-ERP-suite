"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Role } from "@/src/types";
import { ROLES, getDefault } from "@/src/lib/rbac";

interface AuthStore {
  user:            User | null;
  isAuthenticated: boolean;
  isLoading:       boolean;
  login:           (email: string, password: string) => Promise<void>;
  setRole:         (role: Role) => void;
  logout:          () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null, isAuthenticated: false, isLoading: false,

      login: async (email, _password) => {
        set({ isLoading: true });
        await new Promise(r => setTimeout(r, 900));
        // Derive mock role from email prefix
        const prefix = email.split("@")[0].split(".").pop() ?? "admin";
        const roleMap: Record<string, Role> = {
          admin:"admin", hr:"hr", finance:"finance",
          supply:"inventory", inventory:"inventory", projects:"projects",
        };
        const role: Role = roleMap[prefix] ?? "admin";
        set({
          user: { id:"u1", name: roleLabel(role), email, role, tenant:"GLOBAL_PROD" },
          isAuthenticated: true, isLoading: false,
        });
      },

      setRole: (role) => {
        const u = get().user;
        if (u) set({ user: { ...u, role, name: roleLabel(role) } });
      },

      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name:"amdox-auth", partialize: s => ({ user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
);

function roleLabel(role: Role): string {
  const names: Record<Role, string> = {
    admin:"Arjun Mehta", hr:"Aisha Mohammed", finance:"Fatima Al-Hassan",
    inventory:"Nadia Petrov", projects:"James Okoye",
  };
  return names[role];
}
