import { createContext, useContext, useState } from "react";

type AuthContextType = {
  token: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"), // ambil token dari localStorage saat pertama load
  );

  const login = (email: string, password: string): boolean => {
    if (email === "user@demo.com" && password === "password123") {
      setToken("fake-token-123");
      localStorage.setItem("token", "fake-token-123"); // simpan ke localStorage
      return true;
    }
    return false;
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token"); // hapus dari localStorage
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext)!;
}
