"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { LoginModal } from "@/components/auth/LoginModal";

interface AuthModalContextValue {
  isOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const openLogin = useCallback(() => setIsOpen(true), []);
  const closeLogin = useCallback(() => setIsOpen(false), []);

  return (
    <AuthModalContext.Provider value={{ isOpen, openLogin, closeLogin }}>
      {children}
      <LoginModal open={isOpen} onClose={closeLogin} />
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}
