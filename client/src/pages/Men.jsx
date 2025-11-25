import React from 'react'
import Header from '../components/Header'
import Footer from './Footer'
import Product from '../components/Product'

function Men() {
  return (
    <div>
        <Header/>
        <main className='p-8'>
            <div className='space-y-16'>
                <div className='space-y-4'>
                    <h1 className='text-[2rem] font-semibold font-700'>Men's Fashion</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                </div>
                <div className='space-y-2'>
                    <h1 className='text-[1.4rem] font-semibold font-100'>Latest Products</h1>
                    <div className='space-y-4'>
                    <Product/>
                    <Product/>
                    <Product/>
                    </div>
                </div>
            </div>
            {/* <div>

            </div> */}
        </main>
        
        <Footer/>
    </div>
  )
}

export default Men