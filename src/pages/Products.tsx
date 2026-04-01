import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 px-6 md:px-10 py-12">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => setDarkMode(!darkMode)} // kalau klik, darkmode (awalnya false) jadi (true) = putih -> hitam dan sebaliknya
          className="mb-6 px-4 py-2 rounded-lg border dark:text-white"
        >
          {/* kalau darkmode aktif, maka akan bg putih karena awalnya false, kalau tidak maka jadi dark */}
          {darkMode ? "Light Mode" : "Dark Mode"} 
        </button>

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Our Products
          </h1>

          <p className="text-slate-500 dark:text-slate-400">
            Explore selected products with modern style and best value.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.title}
              price={`$${product.price}`}
              image={product.thumbnail}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
