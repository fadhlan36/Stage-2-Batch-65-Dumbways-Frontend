import { useCart } from "../hooks/useCart";

export default function CartSidebar() {
  const { items, updateQuantity, removeItem, loading, totalItems, totalPrice } =
    useCart();

  return (
    <div className="w-80 min-h-screen bg-white border-l border-stone-100 flex flex-col">
      {/* Header */}
      <div className="px-6 py-8 border-b border-stone-100">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-light tracking-tight text-stone-800">
            Cart
          </h2>
          {totalItems > 0 && (
            <span className="text-xs bg-stone-800 text-white px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {items.length === 0 ? (
          <p className="text-sm text-stone-300 text-center pt-12">
            your cart is empty
          </p>
        ) : (
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.product.id} className="flex gap-3">
                <div className="text-2xl">{item.product.image}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-700 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-stone-400 mb-2">
                    Rp {item.product.price.toLocaleString("id-ID")}
                  </p>

                  {/* Quantity control */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      disabled={loading || item.quantity <= 1}
                      className="w-6 h-6 rounded-lg border border-stone-200 text-stone-500 text-sm flex items-center justify-center hover:border-stone-400 disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm text-stone-700 w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      disabled={loading}
                      className="w-6 h-6 rounded-lg border border-stone-200 text-stone-500 text-sm flex items-center justify-center hover:border-stone-400 disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      disabled={loading}
                      className="ml-auto text-xs text-red-300 hover:text-red-500 disabled:opacity-30 cursor-pointer transition-colors"
                    >
                      remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="px-6 py-6 border-t border-stone-100">
          {loading && (
            <p className="text-xs text-stone-400 text-center mb-3">
              updating...
            </p>
          )}
          <div className="flex justify-between items-baseline mb-4">
            <span className="text-sm text-stone-500">Total</span>
            <span className="text-lg font-medium text-stone-800">
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>
          <button className="w-full bg-stone-800 text-white text-sm py-3 rounded-xl hover:bg-stone-700 transition-colors cursor-pointer">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
