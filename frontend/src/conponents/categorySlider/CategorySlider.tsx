import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
//import { useProductHandler } from '@/hooks/product/useProductHandler';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { dummyProducts } from '@/dummyData/productDummyData';

export default function ProductCategorySlider() {
  //const { products } = useProductHandler();

  return (
    <div className="w-[100%] lg:w-[60%] bg-[#f7f7f7] p-3 rounded-xl shadow-2-box-shadow shadow-sm">
      <div className="max-w-7xl mx-auto">
        <h1 className='text-2xl font-bold mb-3'>Categories</h1>
        {/* Product Slider */}
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          navigation={true}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
            1280: { slidesPerView: 5.2 },
            1680: { slidesPerView: 6.4 },
            2280: { slidesPerView: 7.2 }
          }}
          modules={[Navigation]}
          className="product-swiper"
        >
          {dummyProducts?.map((product) => (
            <SwiperSlide key={product.id} className="pb-10">
              <div className="group relative bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-square relative">
                  <Image
                    src={product.images?.[0] || '/placeholder-image.jpg'}
                    alt={product.name}
                    fill
                    loading='lazy'
                    quality={90}
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="flex justify-center align-middle font-medium text-gray-900 truncate">{product.name}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}