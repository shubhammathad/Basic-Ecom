import React from 'react'
import Item from './Item'
import data from '../assets/data.js'
const Popular = (elem,id) => {
  return (
    <div className='flex justify-start flex-wrap gap-10 ml-10 py-10'>
        {data.map((elem,id)=>{
            return (
            <Item
    key={id}
    id={elem.id}
    image={elem.image}
    name={elem.name}
    new_price={elem.new_price}
    old_price={elem.old_price}
    /> )
        })}
    </div>
  )
}

export default Popular