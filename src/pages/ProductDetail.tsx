import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type Product = {
  title: string;
  price: number;
  thumbnail: string;
  description: string;
};

export default function ProductDetail() {
  const { id } = useParams(); // ambil id dari url
  const [product, setProduct] = useState<Product | null>(null); // untuk simpan data product (awalnya kosong)
  const [error, setError] = useState(false); // kalau gagal fetch

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setProduct)
      .catch(() => setError(true));
  }, [id]); // fetch jalan lagi ketika id berubah

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-lg text-red-500">
        Product not found.
      </div>
    );
  }

  if (!product) { // kalau fetch belum selesai
    return (
      <div className="min-h-screen flex justify-center items-center text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
        <div className="p-6 flex items-center justify-center bg-slate-100">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-w-md rounded-xl object-cover"
          />
        </div>

        <div className="p-8 flex flex-col justify-center">
          <Link to="/products" className="mb-6 w-fit">
            <Button className="bg-white text-black border border-gray-300 hover:opacity-70">
              ← Back to Products
            </Button>
          </Link>

          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

          <p className="text-slate-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <p className="text-2xl font-semibold mb-8">${product.price}</p>

          <Button className="w-fit px-8">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
