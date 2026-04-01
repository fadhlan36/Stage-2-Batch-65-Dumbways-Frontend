import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

type Props = {
  children: React.ReactNode;
};

export default function PrivateRoute({ children }: Props) {
  const { token } = useAuth();

  if (!token) { // kalau tidak ada toke (tidak login)
    return <Navigate to="/login" replace />; // kembali ke halaman login
  }

  return <>{children}</>;
}
