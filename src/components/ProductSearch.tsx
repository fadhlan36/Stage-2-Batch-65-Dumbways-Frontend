import { useEffect, useState } from "react";
import { fetchProducts } from "../api/product";
import { useDebounce } from "../hooks/useDebounce";
import "./ProductSearch.css";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export function ProductSearch() {
  const [searchInput, setSearchInput] = useState(""); // menyimpan apa yang user ketik, disimpan ke useState
  const [products, setProducts] = useState<Product[]>([]); // data product di dalam array, tidak berbentuk objek
  const [loading, setLoading] = useState(false); // tanda api bekerja, nilai default false
  const [error, setError] = useState(""); 

  const debouncedSearch = useDebounce(searchInput, 500); // ada params input dari user dan tunggu user berhenti ketik di 1/2 detik

  useEffect(() => { // jalan saat debounce berubah
    if (!debouncedSearch.trim()) { // kalau kosong
      setProducts([]); // hapus isi
      setError(""); // hapus error
      return;
    }

    if (debouncedSearch.trim().length < 2) {
      setError("Minimum 2 characters");
      setProducts([]);
      return;
    }

    setLoading(true); // loading tampil
    setError(""); // pesan error hilang (kalau ada)

    fetchProducts(debouncedSearch)
      .then((data) => { // user berhenti ketik, debounce jalan 
        setProducts(data); // data masuk ke state
      })
      .catch((err: Error) => { // kalau error
        setError(err.message);
        setProducts([]);
      })
      .finally(() => {
        setLoading(false); // apapun hasilnya, loadingnya hilang (false)
      });
  }, [debouncedSearch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { //event ketika ada perubahan/input dari user pada elemen form html
    setSearchInput(e.target.value); // ubah isi state
  };

  return (
    <div className="product-page">
      <div className="search-wrapper">
        <h1>🛍 Product Search</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={searchInput} // isi input yg diketahui react
          onChange={handleChange} // ketika ada perubahan, jalankan handleChange
        />

        {loading && <p className="loading">Loading...</p>} 
        {error && !loading && <p className="error">{error}</p>} 
      </div>

      <div className="product-grid">
        {products.map((product) => ( // loop semua product
          <div key={product.id} className="product-card">
            <img src={product.thumbnail} alt={product.title} /> 
            <div className="product-info">
              <h3>{product.title}</h3> 
              <p>${product.price}</p> 
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
