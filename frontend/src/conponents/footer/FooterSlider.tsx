"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { Mousewheel, Autoplay } from 'swiper/modules';
import { SiComma } from "react-icons/si";

export default function FooterSlider() {

  const messages = [
      {msg: "Duis faucibus enim vitae nunc molestie, arcu facilisis arcu Nullam mattis bibendum, faucibus enim vitae nunc molestie, need arcu Nullam mattis bibendum, vitae nunc molestie, nec nec arcu Nullam mattis..."},
      {msg: "Faucibus enim vitae nunc molestie, arcu facilisis arcu Nullam mattis bibendum, faucibus enim vitae nunc molestie, need arcu Nullam mattis bibendum, vitae nunc molestie, nec nec arcu Nullam mattis..."},
      {msg: "Luis faucibus enim vitae nunc molestie, arcu facilisis arcu Nullam mattis bibendum, faucibus enim vitae nunc molestie, need arcu Nullam mattis bibendum, vitae nunc molestie, nec nec arcu Nullam mattis..."},
  ]

  return (
    <div className='h-[170px] lg:w-3xl lg:h-[120px] overflow-hidden rounded-md'>
      <Swiper
        direction={'vertical'}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={1}
        spaceBetween={8}
        mousewheel={true}
        autoHeight={true}
        modules={[Mousewheel, Autoplay]}
        className="mySwiper h-full"
      >
        {messages.map((message, index) => (
          <SwiperSlide key={index}>
            <div className='bg-[#0504044f] rounded-md p-3 text-xs leading-tight text-white lg:h-[100%]'>
              <div className='flex absolute top-1 right-2 text-amber-300 text-2xl'>
                <SiComma />
                <SiComma />
              </div>
               <h5 className='lg:text-lg p-2'>{message.msg}</h5>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
