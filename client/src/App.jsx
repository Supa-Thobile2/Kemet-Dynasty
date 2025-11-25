import { useState } from 'react'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CreateProduct from './components/CreateProduct'
import Product from './components/Product'
import ProductPage from './pages/ProductPage'
import About from './pages/About'
import Men from './pages/Men'
import Contact from './pages/Contact'


function App() {
  

  return (
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
       <Route path='/men' element={<Men/>}/>
        <Route path='/contact' element={<Contact/>}/>
     <Route path='/pro' element={<CreateProduct/>}/>
     <Route path='/prod' element={<Product/>}/>
          <Route path='/page' element={<ProductPage/>}/>
  </Routes>
  </BrowserRouter>
  )
}

export default App
