"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function BannersPage() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    fetch("/api/banners")
      .then((res) => res.json())
      .then((data) => setBanners(data))
      .catch(() => toast.error("Failed to load banners"));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Banners</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {banners.map((banner: any) => (
          <div
            key={banner._id}
            className="border bg-white p-4 rounded-lg shadow-sm"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h2 className="font-medium">{banner.title}</h2>
            <p className="text-sm text-gray-600">{banner.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
