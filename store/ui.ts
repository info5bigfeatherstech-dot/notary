"use client";

import { create } from "zustand";
import type { Language } from "@/data/site";

type UIStore = {
  mobileMenuOpen: boolean;
  activeFaqId: number | null;
  language: Language;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setActiveFaqId: (id: number | null) => void;
  setLanguage: (language: Language) => void;
};

export const useUIStore = create<UIStore>((set) => ({
  mobileMenuOpen: false,
  activeFaqId: null,
  language: "en",
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  toggleMobileMenu: () =>
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  setActiveFaqId: (activeFaqId) => set({ activeFaqId }),
  setLanguage: (language) => set({ language }),
}));
