'use client';

import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  setAuthenticated: (value: boolean) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  setAuthenticated: (value) => set({ isAuthenticated: value }),
  initialize: () => {
    if (typeof window !== 'undefined') {
      const authData = localStorage.getItem('AUTH');
      set({ isAuthenticated: !!authData });
    }
  },
}));
