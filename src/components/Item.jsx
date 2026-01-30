import React from 'react'
import Img1 from '../assets/p1_product_i1.png'
const Item = (props) => {
  return (
    <div className='flex flex-col w-52 h-90 p-2  shadow-2xl rounded-2xl hover:scale-105 transition-all duration-300 ease-in-out'>
        <div className='flex justify-center w-full h-[80vh] rounded-2xl'><img className='h-full rounded-2xl w-full object-cover overflow-hidden' src={props.image} alt="" /></div>
        <div className='p-1'><p className='leading-4'>{props.name}</p></div>
        <div className='flex  gap-2'>
        <div><p className='ml-1 font-medium text-green-400'>{props.new_price}</p></div>
        <div><p className='line-through '>{props.old_price}</p></div>
        </div>
    </div>
  )
}

export default Item