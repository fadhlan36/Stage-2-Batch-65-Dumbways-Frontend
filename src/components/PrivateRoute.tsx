import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ // function yang berisi logic kalau user (!login) -> kembali ke login page
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = useAuth();

  if (!token) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
