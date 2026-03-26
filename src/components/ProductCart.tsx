type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type Props = {
  product: Product;
  cart: Product[];
  toggleCart: (product: Product) => void;
};

export default function ProductCard({ product, cart, toggleCart }: Props) {
  const isAdded = cart.some((item) => item.id === product.id);

  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card-img" />

      <h3>{product.name}</h3>
      <p>Rp {product.price.toLocaleString()}</p>

      <button
        className={isAdded ? "added-btn" : "add-btn"}
        onClick={() => toggleCart(product)}
      >
        {isAdded ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}