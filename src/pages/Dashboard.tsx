import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { getProductsLimit } from "@/lib/api";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  stock: number;
};

export default function Dashboard() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProductsLimit(6).then((data) => setProducts(data));
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Token: {token}
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {/* Daftar produk */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold">Daftar Produk</h2>
          </div>

          {products.length === 0 ? (
            <p className="p-6 text-center text-slate-400 text-sm">Loading...</p>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-4 px-6 py-4 border-b border-slate-100 last:border-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">{p.title}</p>
                  <p className="text-xs text-slate-400 capitalize">
                    {p.category}
                  </p>
                </div>
                <p className="text-sm font-medium">${p.price}</p>
                <p className="text-xs text-slate-400">{p.stock} unit</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
