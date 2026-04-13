import React from 'react'
import { humanity } from '../ArraysCode/Humanity.js'
import ExceptionCard from './ExceptionCard.jsx'
import ExploreSectionimage from '../assets/Images/ExploreSectionimage (1).webp'
const ExceptionSelection = () => {
  return (
    <div>
          <div className="flex justify-center w-full pt-10 flex-col items-center">
    
      <div className="relative w-[90%] h-[600px]">
        <img
          src={ExploreSectionimage}
          alt=""
          className="w-full h-full object-cover rounded-xl"
        />
        <div className="absolute inset-0 bg-black/50 rounded-xl"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">          
          <h1 className="text-white text-4xl font-bold mb-4">
            Experience Unmatched Hospitality
          </h1>
       <p className="text-gray-200 max-w-2xl mb-6 text-sm md:text-base">
          At Crawford’s Company LLC Airbnb, hospitality isn’t just a service—it’s our passion.
          Our dedicated team is committed to providing exceptional service from the moment you
          book until the end of your stay.
        </p>
          <button className="bg-white text-black px-6 py-3 rounded-lg">
            Contact Us
          </button>

        </div>

      </div>
<div className="pt-10">
  <div className="w-full flex justify-center items-center flex-col">
  <h1 className="text-3xl font-bold p-1">News and Tips</h1>
  <p className="font-normal p-1">Checkout Latest News And Articles From Our Blog</p>
  </div>
<div className='flex flex-col  gap-7 w-full  justify-center sm:flex-col lg:flex-row  '>
{humanity.map((item)=>{
    return(
 <>
 <ExceptionCard key={item.id} item={item}/>
 </>
    )
})}
</div>
</div>
    </div>
    </div>
  )
}

export default ExceptionSelection
