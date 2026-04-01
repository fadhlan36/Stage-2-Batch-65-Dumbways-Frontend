import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext"; // import data login dari auth, header bisa tau user login atau blm
import { Button } from "@/components/ui/button";

export default function Header() {
  const location = useLocation(); // mengetahui user berada di halaman mana
  const navigate = useNavigate(); // berpindah halaman dengan function
  const { token, logout } = useAuth(); // ambil token dan func logout dari useAuth

  const handleLogout = () => {
    logout();
    navigate("/login"); // pindah ke halaman login setelah logout
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo — hidden di mobile yang sangat kecil */}
        <h1 className="text-lg font-semibold hidden sm:block">
          E-Commerce Store
        </h1>
        <h1 className="text-lg font-semibold sm:hidden">🛒</h1>

        {/* Nav */}
        <nav className="flex gap-3 sm:gap-6 items-center text-sm">
          <Link
            to="/"
            className={
              location.pathname === "/" ? "font-bold" : "text-slate-500" // kalau di home, tulisan navbar home tebal
            }
          >
            Home
          </Link>
          <Link
            to="/products"
            className={
              location.pathname === "/products" ? "font-bold" : "text-slate-500"
            }
          >
            Products
          </Link>
          <Link
            to="/cart"
            className={
              location.pathname === "/cart" ? "font-bold" : "text-slate-500"
            }
          >
            Cart
          </Link>
          {token && (
            <Link
              to="/dashboard"
              className={
                location.pathname === "/dashboard"
                  ? "font-bold"
                  : "text-slate-500"
              }
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Auth button */}
        <div>
          {token ? (
            <Button size="sm" variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button size="sm" onClick={() => navigate("/login")}>
              Login
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
