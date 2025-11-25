import React from "react";
import Button from "../components/Button";

function Hero() {
  return (
    <div className="p-8 ">
        <div className='hidden md:block'>
            image
        </div>
      <div className="space-y-16 p-8">
        <div className='space-y-4'>
          <h1 className='text-[1.4rem] font-700 font-bold'>Honoring ancient Wisdom</h1>
          <p className='text-[.8rem] font-300 font-regular'>Embracing the timeless wisdom of Kemet, one garment at a time.</p>

        </div>
       

        <div className="space-y-8">
          <Button text="Shop Now" />
          <p className='text-[.8rem] font-semibold font-200'>Discover apparel that connects you to the roots of African spirituality and culture.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
