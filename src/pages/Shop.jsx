import React from 'react'
import Popular from '../components/Popular'
import Hero from '../components/Hero'

const Shop = () => {
  return (
    <div>
      <Hero/>
      <p className='font-semibold text-2xl pl-12'>New Arrivals</p>
      <Popular/>
      </div>
  )
}

export default Shop