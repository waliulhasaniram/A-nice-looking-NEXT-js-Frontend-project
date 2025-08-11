"use client";
import HeroBannerSlider from "@/conponents/HeroSection/HeroBannerSlider";
import CategorySlider from "@/conponents/categorySlider/CategorySlider";

import ProductSlider from "@/conponents/productCard/ProductSlider";
import ThreePartPromotion from "@/conponents/promotion/ThreePartPromotion";
import TwoPartPromotion from "@/conponents/promotion/TwoPartPromotion";
import categoryPromo from "../../public/category_promotion.webp"
import Image from "next/image";

export default function Home() {

  return (
    <main>
        <HeroBannerSlider />
        <div className="flex flex-wrap justify-around items-center bg-[#ffffff] p-5 mb-2 mt-4">
          <CategorySlider />
          <div className='relative mt-5 text-white'>
            <Image src={categoryPromo} alt='ear_buds' loading='lazy' className='w-full rounded-2xl mt-2'/>
            <div className='absolute top-2 lg:top-20 left-8 '>
                <p>Big Saving</p>
                <h4 className='lg:text-2xl font-bold'>Lenovo Touch Pad</h4>
                <button className='bg-amber-300 text-black font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 10%</button>
            </div>
        </div>

        </div>

        <div className=" bg-[#f7f7f7] p-5 mb-4 mt-4">
          <div className="flex justify-between items-center lg:w-[88.5%] mr-auto ml-auto">
            <h1 className="font-bold text-2xl mb-3">New Arrival</h1>
            <button className="bg-transparent p-2 rounded-full text-gray-600 hover:text-blue-500 hover:underline hover:cursor-pointer">View All</button> 
          </div>
          <ProductSlider />
        </div>
        <div className="w-full mr-auto ml-auto">
          <ThreePartPromotion/>
        </div>
        <div className=" bg-[#fbff021c] p-5 mb-4 mt-4">
          <div className="flex justify-between items-center lg:w-[88.5%] mr-auto ml-auto">
            <h1 className="font-bold text-2xl mb-3">Featured Products</h1>
            <button className="bg-transparent p-2 rounded-full text-gray-600 hover:text-blue-500 hover:underline hover:cursor-pointer">View All</button> 
          </div>
          <ProductSlider />
        </div>
        <TwoPartPromotion />
    </main>
  );
}
