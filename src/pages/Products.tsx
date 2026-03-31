import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

type Product = { // definikan type product
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products)); // data fetch disimpan ke state
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-6 md:px-10 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Our Products
          </h1>

          <p className="text-slate-500">
            Explore selected products with modern style and best value.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => ( // loop utk menampilkan product
            <ProductCard                // render component card (tampilan card)
              key={product.id}         // key agar react tahu setiap perubahan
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
