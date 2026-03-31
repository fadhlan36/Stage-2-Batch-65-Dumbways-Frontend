import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to Our E-Commerce Store
        </h1>

        <p className="text-slate-600 text-lg mb-8">
          Discover amazing products with affordable prices and modern style.
        </p>

        <Link to="/products">
          <Button className="px-8 py-6 text-lg">Shop Now</Button>
        </Link>
      </div>
    </div>
  );
}
