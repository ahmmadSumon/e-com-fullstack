"use client";

import React from "react";
import { WobbleCard } from "../components/ui/wobble-card";

interface Banner {
  image: string;
  bgColor: string;
  containerSpan?: string;
}

const banners: Banner[] = [
  {
    image: "/1.webp",
    bgColor: "bg-pink-800",
    containerSpan: "col-span-1 lg:col-span-2",
  },
  {
    image: "/2.png",
    bgColor: "bg-purple-700",
  },
  {
    image: "/3.webp",
    bgColor: "bg-blue-900",
    containerSpan: "col-span-1 lg:col-span-3",
  },
];

export function BannerSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full mt-28">
      {banners.map((banner, idx) => (
        <WobbleCard
          key={idx}
          containerClassName={`${banner.containerSpan ?? "col-span-1"} ${
            banner.bgColor
          } min-h-[250px] lg:min-h-[300px] relative overflow-hidden`}
        >
          <img
            src={banner.image}
            width={400}
            height={300}
            alt={`Banner ${idx + 1}`}
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
          />
        </WobbleCard>
      ))}
    </div>
  );
}
