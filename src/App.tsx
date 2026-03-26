import { useState } from "react";
import ProductCard from "./components/ProductCart";
import CartPopup from "./components/CartPopup";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function App() {
  const products: Product[] = [
    {
      id: 1,
      name: "Headphone",
      price: 350000,
      image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
    },
    {
      id: 2,
      name: "Keyboard",
      price: 500000,
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
    },
    {
      id: 3,
      name: "Mouse",
      price: 200000,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
    }
  ];

  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);

  const toggleCart = (product: Product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Product List</h1>

        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          🛒 {cart.length}
        </button>
      </header>

      {showCart && <CartPopup cart={cart} />}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            toggleCart={toggleCart}
          />
        ))}
      </div>
    </div>
  );
}