import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, FreeMode, A11y  } from "swiper/modules";

// Core Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import Link from 'next/link';
import Image from 'next/image';
import { MdOutlineArrowForward } from 'react-icons/md';

const HeroBannerSlider = () => {
    const banners = [
        {
        id: 1,
        title: "New Collection 50% Off",
        image: "/slider2.jpg",
        link: "/",
        },
        {
        id: 2,
        title: "New Collection 30% Off",
        image: "/slider1.jpg",
        link: "/",
        },
    ]
  return (
    <div
      className="relative w-full pb-8"
      style={
          {
          "--swiper-navigation-color": "#ffd311",
          "--swiper-pagination-color": "#ffd311",
          "--swiper-navigation-size": "25px",
          } as React.CSSProperties
      }
    >
        <Swiper
        modules={[Navigation, Pagination, Autoplay, FreeMode, A11y]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        freeMode={{ enabled: true, momentumBounce: true }}
        grabCursor
        centeredSlides
        slidesPerView={1}
        spaceBetween={0}
        navigation
        pagination={{ clickable: true }}
        speed={600} // transition duration
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full">
              {/* Clickable Overlay */}
              <Link
                href={banner.link}
                aria-label={`Go to ${banner.title}`}
                className="absolute inset-0 z-10 block"
              >
                <span className="sr-only">Go to {banner.title}</span>
              </Link>

              {/* Banner Image */}
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                loading="lazy"
                sizes="100vw"
                className="object-cover"
              />

              {/* Caption */}
              <div className="absolute top-30 left-8 lg:top-50 lg:left-35 bg-black/50 text-white px-4 py-2 rounded-md">
                <p className="text-lg lg:text-2xl font-bold">{banner.title}</p>
                <Link href="/product"><button className='flex items-center gap-3 bg-amber-300 text-black p-1 mt-2 rounded-md hover:bg-black hover:font-bold hover:duration-700 hover:ease-in-out'>Shop now <MdOutlineArrowForward /> </button></Link>
              </div>
            </div>
          </SwiperSlide>
        ))}

      </Swiper>
    </div>
  )
}

export default HeroBannerSlider;
