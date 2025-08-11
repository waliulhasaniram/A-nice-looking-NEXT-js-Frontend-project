"use client";
//import { useProductHandler } from "@/hooks/product/useProductHandler";
import Image from "next/image";
import React from "react";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode } from "swiper/modules";
import { dummyProducts } from "@/dummyData/productDummyData";

export default function ProductSlider() {
  // const { products } = useProductHandler();

  return (
    <div className="flex justify-center align-center lg:w-[90%] ml-auto mr-auto lg:px-4">
      <Swiper
        slidesPerView={1.2} // Show 1.2 slides on small screens
        spaceBetween={16}
        freeMode={true}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
          hideOnClick: true,
        }}
        // pagination={{ clickable: true}}
        breakpoints={{
          640: { slidesPerView: 2.2, spaceBetween: 20 },
          1024: { slidesPerView: 3.2, spaceBetween: 24 },
          1280: { slidesPerView: 4.2, spaceBetween: 28 },
          1680: { slidesPerView: 6.2, spaceBetween: 28 },
          2280: { slidesPerView: 6.2, spaceBetween: 28 },
        }}
        modules={[FreeMode]}
        className="product-swiper">
        {dummyProducts.length === 0 ? (
          <>
          {dummyProducts.map((demo, index)=>(
          <div key={index} className="max-w-xs rounded-lg border shadow-md p-4">
            <div className="flex justify-center">
              <div className="w-40 h-40 bg-gray-200 animate-pulse rounded"></div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div> 
              <div className="h-6 bg-gray-300 rounded w-1/2 animate-pulse"></div> 
            </div>

            <div className="mt-4">
              <div className="h-10 w-full bg-yellow-400 rounded animate-pulse"></div>
            </div>
          </div>
          ))}
          
          </>

        ):(
          <>
          {dummyProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                {/* Image container */}
                <div className="relative aspect-square w-full">
                  <Image
                    src={product.images?.[0] || "/placeholder-image.jpg"}
                    alt={product.name}
                    fill
                    loading="lazy"
                    className="object-cover p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
  
                {/* Product info */}
                <div className="p-4 border-t border-gray-100">
                  <h3 className="font-semibold text-gray-900 line-clamp-1 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-lg font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
  
                  {/* Add to cart button */}
                  <button className="mt-3 w-full bg-amber-300 hover:bg-amber-400 text-black font-medium py-2 rounded-lg transition-colors duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
          </>
        )}
      </Swiper>
    </div>
  );
}
