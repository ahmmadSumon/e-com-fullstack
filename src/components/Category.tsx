"use client";

import Image from "next/image";

type CategoryItem = {
  name: string;
  image: string;
  link: string;
};

type CategoryProps = {
  items: CategoryItem[];
};

const Category = ({ items }: CategoryProps) => {
  return (
    <div className="relative mt-12 flex flex-col justify-center items-center w-full">
      <h2 className="text-xl font-bold text-center text-gray-800 mb-4">
        Shop by Categories
      </h2>

      {/* Scrollable container for mobile */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex-shrink-0 w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] text-center"
          >
            <a
              href={item.link}
              className="group block rounded-xl p-4 bg-white shadow-md hover:shadow-xl transform hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-center items-center">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="w-[60px] h-[60px] md:w-[70px] md:h-[70px] object-cover rounded-lg mb-2 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <p className="text-sm font-medium text-gray-600 group-hover:text-blue-600 transition">
                {item.name}
              </p>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
