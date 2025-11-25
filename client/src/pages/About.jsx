import React from 'react'
import Header from '../components/Header'
import Footer from './Footer'

function About() {
  return (
    <div>
        <Header/>
        <main className=' p-8 space-y-20'>
            <h1 className='text-[2rem] font-bold font-700'>About</h1>
           <div className='space-y-4'>
            <p className='text-[.8rem] font-300 font-semibold'>Step into the world of ancient Kemet, where the gods and goddesses of Egypt's golden past meet modern style. Our kemetic-inspired clothing collection is designed to honour the rich spiritual heritage of the Nile Valley, blending traditional symbols, motifs, and philosophies with contemporary fashion.</p>
            <p className='text-[.8rem] font-300 font-semibold'>Each Piece is crafted to evoke the majesty, balance, and harmony of Kemet's enduring legacy. Wear the symbols of Ankh, Was, and Djed with pride, and let the wisdom of the ancients inspire your modern journey.</p>
            
        </div>

        </main>
        <Footer/>
    </div>
  )
}

export default About