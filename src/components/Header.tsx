import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const navItem = (path: string, label: string) => (
    <Link
      to={path}
      className={`text-sm font-medium transition ${
        location.pathname === path
          ? "text-black"
          : "text-slate-500 hover:text-black"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold tracking-tight">
          E-Commerce Store
        </h1>

        <nav className="flex gap-8">
          {navItem("/", "Home")}
          {navItem("/products", "Products")}
          {navItem("/cart", "Cart")}
        </nav>
      </div>
    </header>
  );
}
