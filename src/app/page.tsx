import Category from "@/components/Category";
import { Navbar } from "@/components/Navbar";
import { BannerSection } from "@/components/WobbleCardDemo";

import Image from "next/image";
const categories = [
  { name: "Earbuds", image: "/earbuds.webp", link: "/product/1" },
  { name: "Cases", image: "/Cases_100_100.webp", link: "/product/2" },
  { name: "Smartwatch", image: "/Smartwatch_100_100.webp", link: "/product/3" },
  { name: "Powerbank", image: "/Powerbank.webp", link: "/product/4" },
  { name: "Sunglass", image: "/Sunglass_100_100.webp", link: "/product/5" },
  { name: "Cases2", image: "/Cases_100_100.webp", link: "/product/6" },
];
export default function Home() {
  return (
    <>
      <Navbar/>
     <BannerSection/>
     <Category items={categories} itemsToShow={4}/>
    </>
 
  );
}
