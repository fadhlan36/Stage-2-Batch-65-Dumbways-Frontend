import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type ProductCardProps = {
  id: number;
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  id,
  name,
  price,
  image,
}: ProductCardProps) {
  return (
    <div className="group bg-card text-card-foreground rounded-2xl border border-border overflow-hidden hover:shadow-lg transition duration-300">
      <div className="bg-muted p-4">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-5">
        <h2 className="text-base font-semibold line-clamp-1 mb-2">{name}</h2>
        <p className="text-lg font-bold mb-4">{price}</p>

        <Link to={`/products/${id}`}>
          <Button className="w-full rounded-xl">View Detail</Button>
        </Link>
      </div>
    </div>
  );
}
