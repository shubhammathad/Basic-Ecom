import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Cart from './pages/Cart'
import Login from './pages/Login'
import Shop from './pages/Shop'

const App = () => {
  return (
    
    <div>
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop category='all'/>}  />
        <Route path='/men' element={<Shop category='men'/>}  />
        <Route path='/women' element={<Shop  category='women'/>}/>
        <Route path='/kids' element={<Shop/>} category='kids'/>
        <Route path='/cart' element={<Cart/>} />
        <Route path='/login' element={<Login/>} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App