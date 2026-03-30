export async function fetchProducts(query: string) {
    const response = await fetch(
        `https://dummyjson.com/products/search?q=${query}` // fetch data dari api publik
    );

    const data = await response.json(); // ubah hasil fetch jadi json

    if (!data.products || data.products.length === 0) {
        throw new Error("Product not found");
    }

    return data.products;
}