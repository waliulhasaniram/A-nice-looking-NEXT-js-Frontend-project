import React from 'react'
import img1 from '../../../public/banner_headphone.jpg';
import img2 from '../../../public/banner_laptop.jpg';
import img3 from '../../../public/banner_watch.jpg';
import Image from 'next/image';

export default function ThreePartPromotion() {
  return (
    <div className='flex flex-wrap justify-center items-center align-middle gap-5 mb-5 lg:w-full'>
        <div className='relative text-white'>
            <Image src={img1} alt='ear_buds' loading='lazy' className='w-full'/>
            <div className='absolute top-2 lg:top-20 right-4 '>

                <p>Big Saving</p>
                <h4 className='lg:text-2xl font-bold'>Apple Airpods</h4>
                <button className='bg-amber-300 text-black font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 20%</button>
            </div>
        </div>
        <div className='relative text-white'>
            <Image src={img2} alt='ear_buds' loading='lazy' className='w-full'/>
            <div className='absolute top-2 lg:top-20 right-4 '>
                <p>Big Saving</p>
                <h4 className='lg:text-2xl font-bold'>Lenovo laptop</h4>
                <button className='bg-amber-300 text-black font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 10%</button>
            </div>
        </div>
        <div className='relative text-black'>
            <Image src={img3} alt='ear_buds' loading='lazy' className='w-full'/>
            <div className='absolute top-2 lg:top-20 right-4 '>
                <p>Big Saving</p>
                <h4 className='lg:text-2xl font-bold'>Apple Watch</h4>
                <button className='bg-black text-white font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 20%</button>
            </div>
        </div>

    </div>
  )
}