'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser, UserRole } from '@/lib/types';
import { loginAs as apiLoginAs } from '@/lib/api/auth';

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  loginAs: (role: UserRole) => Promise<AuthUser>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      loginAs: async (role) => {
        set({ loading: true });
        const user = await apiLoginAs(role);
        set({ user, loading: false });
        return user;
      },
      logout: () => set({ user: null }),
    }),
    { name: 'viajes-360-auth' }
  )
);
