import React from 'react'
import logo from '../assets/logo.png'
import cart from '../assets/cart_icon.png'
import { Link } from 'react-router-dom'
import Cart from '../pages/Cart'
import { useState } from 'react'

const Navbar = () => {
    const [menu, setmenu] = useState('shop')
  return (
    <div className='flex justify-around shadow-xl p-1 border-b-2'>

        <div className='flex items-center gap-4 '>
            <img className='w-13 ' src={logo} alt="logo" />
            <p className='text-xl '>Shopee</p>
        </div>

        <div className='flex'>
            <ul className='flex items-center justify-around gap-15 text-xl  '>
                <li onClick={()=>{setmenu('shop')}} className='cursor-pointer flex flex-col items-center '><Link to='/'>Shop</Link>{menu==='shop'?<hr className='w-[80%] h-1 bg-red-400 border-none rounded-full'/>:<></>}</li>
                <li onClick={()=>{setmenu('men')}} className='cursor-pointer flex flex-col items-center'><Link to='/men'>Mens</Link>{menu==='men'?<hr className='w-[80%] h-1 bg-red-400 border-none rounded-full'/>:<></>}</li>
                <li onClick={()=>{setmenu('women')}} className='cursor-pointer flex flex-col items-center'><Link to='/women'>Women</Link>{menu==='women'?<hr className='w-[80%] h-1 bg-red-400 border-none rounded-full'/>:<></>}</li>
                <li onClick={()=>{setmenu('kids')}} className='cursor-pointer flex flex-col items-center'><Link to='/kids'>Kids</Link>{menu==='kids'?<hr className='w-[80%] h-1 bg-red-400 border-none rounded-full'/>:<></>}</li>
            </ul>
        </div>

        <div className='flex items-center gap-4'>
            <Link to='/login'><button className='border-2 cursor-pointer border-black rounded-2xl w-20 h-10 font-medium hover:bg-emerald-500 hover:text-white'>Login</button></Link>
            <Link to='/cart'><img className='w-8 cursor-pointer' src={cart} alt="cart" /></Link>
        </div>
    </div>
  )
}

export default Navbar