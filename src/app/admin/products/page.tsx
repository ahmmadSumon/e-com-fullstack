"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => toast.error("Failed to load products"));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p: any) => (
          <div key={p._id} className="bg-white p-4 rounded-lg shadow-sm border">
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h2 className="font-medium">{p.name}</h2>
            <p className="text-sm text-gray-600">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
