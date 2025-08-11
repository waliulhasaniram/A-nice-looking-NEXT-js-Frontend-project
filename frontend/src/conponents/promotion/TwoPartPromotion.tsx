import img1 from '../../../public/bottom-banner-1.jpg';
import img2 from '../../../public/bottom-banner-2.jpg';
import Image from 'next/image';

export default function TwoPartPromotion() {
  return (
   <div className='flex flex-wrap justify-center items-center align-middle gap-5 mb-5 w-[100%]'>
           <div className='relative text-white w-[100%] lg:w-[55%]'>
               <Image src={img1} alt='ear_buds' loading='lazy' className='w-full'/>
               <div className='absolute lg:top-20 right-10 '>
                   <p>Big Saving</p>
                   <h4 className='text-2xl font-bold'>Apple Airpods</h4>
                   <button className='bg-amber-300 text-black font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 20%</button>
               </div>
           </div>
           <div className='relative text-black w-[100%] lg:w-[26.8%]'>
               <Image src={img2} alt='ear_buds' loading='lazy' className='w-full'/>
               <div className='absolute top-20 left-5 '>
                   <p>Big Saving</p>
                   <h4 className='text-2xl font-bold'>Lenovo laptop</h4>
                   <button className='bg-black text-white font-bold p-2 mt-2 rounded-full hover:cursor-pointer hover:p-3 hover:duration-300 hover:ease-in-out'>Save 10%</button>
               </div>
           </div>

       </div>
  )
}