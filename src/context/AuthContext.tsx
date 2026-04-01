import { createContext, useContext, useState } from "react";

type AuthContextType = {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"), // ambil token dari local storage
  );

  const login = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem("token", newToken); //simpan token ke localstorage
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token"); // hapus token dari localstorage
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
