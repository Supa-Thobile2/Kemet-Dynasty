import React from 'react'
import Header from '../components/Header'
import Footer from './Footer'
import Button from '../components/Button'

function Contact() {
  return (
    <div>
        <Header/>
        <main className='p-8 space-y-4'>
            <div>
                <h1 className='text-[2rem] font-bold font-600'>Contact Us</h1>
                <p>Lorem ipsum dolor sit.</p>
            </div>
            <div className='p-2'>
                <form className='w-full mx-auto space-y-4'>
                    <div className='space-y-2'>
                        <label className='block text-[1rem] font-bold font-300'>Name:</label>
                        <input type="text" name="name" id="name" className='border border-[gray] p-2 rounded w-full' />
                    </div>
                    <div className='space-y-2'>
                        <label className='block text-[1rem] font-bold font-300'>Last Name:</label>
                        <input type="text" name="lname" id="lname" className='border border-[gray] p-2 rounded w-full' />
                    </div>
                    <div className='space-y-2'>
                        <label className='block text-[1rem] font-bold font-300'>Email:</label>
                        <input type="email" name="email" id="email" className='border border-[gray] p-2 rounded w-full' />
                    </div>
                    <div className='space-y-2'>
                        <label className='block text-[1rem] font-bold font-300'>Name:</label>
                        <input type="text" name="name" id="name" className='border border-[gray] p-2 rounded w-full' />
                    </div>
                    <Button text='Submit'/>
                </form>
            </div>
        </main>
        <Footer/>
    </div>
  )
}

export default Contact