import React from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Footer from './Footer'

function ProductPage() {
  return (
    <div>
        <Header/>
        <div className='space-y-4 p-4'>
        <main className='block p-2  border border-[lightgray] space-y-8 md:flex'>
            <div className='border-2'>
                image
            </div>
            <div className='space-y-8 p-4'>
                <div className='flex items-center justify-between'>
                               <h4 className='text-[1.5rem] font-bold font-500'>Title</h4>
                <p className='text-[.8rem] font-bold font-300'>categogy_id</p>
                </div>
         

                <div className='space-y-2'>
                    <p className='text-[.8rem] font-regular font-300 '>Description</p>
                    <p className='text-[.8rem] font-bold font-200'>Price</p>
                </div>
                <div className='flex items-center justify-evenly'>
                    <Button text='+'/>
                        <span className='text-[2rem] font-bold font-600'>0</span>
                    <Button text='-'/>
                </div>
            </div>
            <Button text='Add to cart'/>
        </main>
        <Footer/>
        </div>
    </div>
  )
}

export default ProductPage