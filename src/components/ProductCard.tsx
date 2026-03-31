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
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition duration-300">
      <div className="bg-slate-100 p-4">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-5">
        <h2 className="text-base font-semibold text-slate-800 line-clamp-1 mb-2">
          {name}
        </h2>

        <p className="text-lg font-bold text-slate-900 mb-4">{price}</p>

        <Link to={`/products/${id}`}>
          <Button className="w-full rounded-xl">View Detail</Button>
        </Link>
      </div>
    </div>
  );
}
