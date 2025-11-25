import React from 'react'
import Header from '../components/Header'
import Footer from './Footer'
import Hero from './Hero'
import Product from '../components/Product'

function Home() {
  return (
    <div className=''>
        <Header/>
        <div className='space-y-4'>
        <main className='space-y-4'>
        <Hero/>
        <div className='p-8  space-y-8'>
            <h1 className='text-xl font-bold font-700'>Latest Products</h1>
            <div className='block p-2 space-y-4 md:flex'>
                <Product
                title='Sundata Sweater'
                category_id="men's sweater"
                description='Superfly'
                />
                 <Product
                title='Afeni Cuban Summer Dresses'
                category_id="men's sweater"
                description='Superfly'
                />
                 <Product
                title='Bangles This time'
                category_id="Jewellery"
                description='Bind time, free consciousness'
                />
            </div>
        </div>
        </main>
        <Footer/>
        </div>
    </div>
  )
}

export default Home