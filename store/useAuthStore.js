import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  // userData will be the object we get from the "API"
  login: (userData) => set({ 
    user: userData, 
    isAuthenticated: true 
  }),
  
  logout: () => {
    // Clear the store and local storage if you use it
    set({ user: null, isAuthenticated: false });
  },
}));