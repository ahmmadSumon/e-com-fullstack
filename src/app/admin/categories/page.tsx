"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => toast.error("Failed to load categories"));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((c: any) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded-lg shadow-sm border text-center"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-24 h-24 mx-auto object-cover rounded-md mb-2"
            />
            <h2 className="font-medium">{c.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
