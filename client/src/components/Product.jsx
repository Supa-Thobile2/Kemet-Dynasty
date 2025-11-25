import React from 'react'
import Button from './Button'

function Product({title, description, price, category_id}) {
  return (
    <div className='border border-[gray] shadow-lg flex items-center flex-col'>
      <div className='w-full border'>
        image

      </div>

        {/* <h4 className='text-md font-500 font-semibold'>{title}</h4>
        <p className='text-sm font-400 font-light'>{category_id}</p>
        <p className='text-sm font-bold font-400'>{description}</p>
        <p className='text-sm font-semibold font-200 '>{price}</p> */}
        <div className='space-y-2 py-4'>
           <h4  className='text-md font-500 font-semibold'>Tshirt</h4>
        <p className='text-sm font-400 font-light'>Lorem, ipsum dolor.</p>
        <p className='text-sm font-400 font-light'>Lorem ipsum dolor sit amet consectetur.</p>
        <p  className='text-sm font-400 font-light'>20</p>
        <div className='w-full'>
        <Button text='Explore'/>
        </div>

        </div>
       
    </div>
  )
}

export default Product