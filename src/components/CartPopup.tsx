type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type Props = {
  cart: Product[];
};

export default function CartPopup({ cart }: Props) {
  return (
    <div className="popup">
      <h3>Cart Items</h3>

      {cart.length === 0 ? (
        <p>Cart kosong</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="popup-item">
            <img src={item.image} alt={item.name} className="popup-img" />

            <div>
              <p>{item.name}</p>
              <small>Rp {item.price.toLocaleString()}</small>
            </div>
          </div>
        ))
      )}
    </div>
  );
}