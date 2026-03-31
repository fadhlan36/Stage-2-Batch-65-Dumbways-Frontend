import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Cart() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="bg-white shadow rounded-2xl p-10 text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>

        <p className="text-slate-600 mb-6">
          Looks like you haven’t added anything yet.
        </p>

        <Link to="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    </div>
  );
}
