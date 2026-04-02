import { products } from "../data/product";
import { useCart } from "../hooks/useCart";

export default function ProductList() {
  const { addToCart, items, loading } = useCart();

  const getQuantityInCart = (productId: number) =>
    items.find((i) => i.product.id === productId)?.quantity ?? 0;

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-light tracking-tight text-stone-800 mb-8">
        Products
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product) => {
          const qty = getQuantityInCart(product.id);
          return (
            <div
              key={product.id}
              className="bg-white border border-stone-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-stone-200 transition-all"
            >
              <div className="text-4xl mb-4 text-center">{product.image}</div>
              <p className="text-xs text-stone-400 mb-1">{product.category}</p>
              <p className="text-base font-medium text-stone-800 mb-1 leading-tight">
                {product.name}
              </p>
              <p className="text-sm text-stone-500 mb-4">
                Rp {product.price.toLocaleString("id-ID")}
              </p>

              {qty > 0 ? (
                <div className="flex items-center justify-between bg-stone-50 rounded-xl px-3 py-2">
                  <span className="text-xs text-stone-500">{qty} in cart</span>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={loading}
                    className="text-xs bg-stone-800 text-white px-3 py-1 rounded-lg disabled:opacity-50 cursor-pointer transition-opacity"
                  >
                    + add
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(product)}
                  disabled={loading}
                  className="w-full text-sm bg-stone-800 text-white py-2 rounded-xl disabled:opacity-50 cursor-pointer hover:bg-stone-700 transition-colors"
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
