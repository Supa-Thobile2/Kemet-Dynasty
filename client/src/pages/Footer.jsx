import React from 'react'

function Footer() {
  return (
    <div className='block space-y-4 p-8  md:flex items-center justify-between'>
        <div className='space-y-2'>
            <h1 className='text-lg font-500 font-medium'>Kemet Dynasty Store</h1>
            <p className='text-sm font-200 font-light'>Seth</p>
        </div>
        
        <div>
            <ul className='block space-y-4 md:flex items-center justify-between'>
                <li>Home</li>
                <li>Men</li>
                <li>Women</li>
                <li>Children</li>
                <li>About</li>
                <li>Contact</li>   
            </ul>
        </div>

        <p>Copyright 2025 Kemet Dynasty</p>
    </div>
  )
}

export default Footer