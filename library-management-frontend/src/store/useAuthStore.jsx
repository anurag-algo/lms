// src/store/useAuthStore.jsx
import { create } from "zustand"; // Ensure this line is exactly like this

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  login: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },
}));
