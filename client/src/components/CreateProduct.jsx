import React from 'react'
import Button from './Button'

function CreateProduct() {
  return (
    <div className=' p-4  flex items-center justify-center flex-col h-[100vh]'>
        <div className='p-2 border border-[lightgray] w-full mx-auto'>
        <div className='space-y-1'>
             <h3 className='text-lg font-600 font-semibold'>Add New Product</h3>
             <p className='text-md font-400 font-light'>New in stock</p>

        </div>
       
        <div className='p-2'>
            <form className='space-y-8'>
                <div  className='space-y-2'>
                    <label htmlFor="name" className='block text-md font-bold font-500'>Product Name:</label>
                    <input type="text" name="name" id="name" className='border p-2 text-sm font-semibold font-400 w-full outline-none'/>
                </div>
                 <div className='space-y-2'>
                    <label htmlFor="description"  className='block text-md font-bold font-500'>Product Description:</label>
                    <input type="text" name="description" id="description" className='border p-2 text-sm font-semibold font-400 w-full outline-none'/>
                </div>
                 <div className='space-y-2'>
                    <label htmlFor="description"  className='block text-md font-bold font-500'>Product Price:</label>
                    <input type="text" name="description" id="description" className='border text-sm font-semibold font-400 w-full p-2 outline-none'/>
                </div>
                 <div className='space-y-2'>
                    <label htmlFor="stock"  className='block text-md font-bold font-500'>Product Stock:</label>
                    <input type="text" name="stock" id="stock" className='border text-sm font-semibold font-400 w-full outline- p-2'/>
                </div>
                <Button text='Submit'/>
            </form>

        </div>
        </div>
    </div>
  )
}

export default CreateProduct