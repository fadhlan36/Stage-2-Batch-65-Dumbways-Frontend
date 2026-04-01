const BASE_URL = "https://dummyjson.com";

// Fetch semua produk
export async function getProducts() {
    const res = await fetch(`${BASE_URL}/products`);
    const data = await res.json();
    return data.products;
}

// Fetch produk by ID
export async function getProductById(id: number) {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    return res.json();
}

// Fetch produk dengan limit
export async function getProductsLimit(limit: number) {
    const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
    const data = await res.json();
    return data.products;
}