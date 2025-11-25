import React from 'react'

function Header() {
  return (
    <header className='p-4'>
        <div className=''>
            <nav className='hidden md:flex items-center justify-between'>
                <div>
                    <h1 className='text-lg font-700 font-bold'>Kemet Dynasty</h1>
                    <p className='text-sm font-400 font-regular'>Master teacher threads</p>
                </div>
                <div>
                    <ul className='flex items-center justify-between'>
                        <li>Home</li>
                        <li>Men</li>
                        <li>Women</li>
                        <li>Children</li>
                    </ul>
                </div>
            </nav>
        </div>
        <div>
            <nav  className='flex items-center justify-between md:hidden '>
                <div>
                    <h1 className='text-lg font-700 font-bold'>Kemet Dynasty</h1>
                    <p className='text-sm font-400 font-regular'>Master teacher threads</p>
                </div>
                <div>
                    icon
                    {/* <div>
                    <ul>
                        <li>Home</li>
                        <li>Men</li>
                        <li>Women</li>
                        <li>Children</li>
                    </ul>
                    </div> */}
                </div>
            </nav>
        </div>
    </header>
  )
}

export default Header