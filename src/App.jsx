import React, { useState } from 'react'
import Home from './pages/home/Home'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/nav/Nav'
import Footer from './components/Footer/Footer'
import Shoping from './pages/shop/Shoping'
import Cart from './pages/cart/Cart'
import Contact from './pages/contact/contact'

function App() {
  const[search,setSearch]=useState("");
  return (
    <>
    <Nav search={search} setSearch={setSearch} />    
    <Routes> 
     <Route path='/' element={<Home search={search}/>}/>
     <Route path='/shop' element={<Shoping search={search} />}/>
     <Route path='/cart' element={<Cart search={search}/>}/>
     <Route path='/contact' element={<Contact/>}/>
    </Routes>
    <Footer/>  
    </>
  )
}

export default App