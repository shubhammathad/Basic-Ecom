import React from 'react'
import arrow from '../assets/arrow.png'
import heroimg from '../assets/hero_image.png'
const Hero = () => {
  return (
    <div className='flex  items-center w-full h-screen bg-linear-to-b from-red-300 to-white '> 

      <div className=' w-[50%] h-full p-5 pl-20 pt-25 px-5'>
      <div><p className='text-2xl font-semibold'>NEW ARRIVALS ONLY</p></div>
      <div><p className='font-bold text-7xl tracking-tight leading-20'>new <br /> collections <br />for everyone</p></div>
      <div className='cursor-pointer mt-6 flex flex-row items-center justify-evenly font-semibold text-xl bg-orange-400 w-60 text-white rounded-full h-10'>Latest Collection <img className='w-6 object-cover' src={arrow} alt="img" /></div>
      </div>

      <div className='w-[50%] h-screen flex  justify-center '>  
        <img className='w-100 object-cover' src={heroimg} alt="heroimg" />
      </div>
    </div>
  )
}


export default Hero