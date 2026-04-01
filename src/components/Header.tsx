import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";

export default function Header() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        🎬 Movie List
      </Link>

      <nav className="flex gap-4 items-center">
        <Link
          to="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Home
        </Link>
        {token && (
          <Link
            to="/favorites"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Favorites
          </Link>
        )}
      </nav>

      <div>
        {token ? (
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Button onClick={() => navigate("/login")}>Login</Button>
        )}
      </div>
    </header>
  );
}
