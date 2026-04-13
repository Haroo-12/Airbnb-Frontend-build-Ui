import React from 'react'
import {footer} from '../ArraysCode/Footer.js'
import FooterCard from './FooterCard.jsx'
const FooterSection = () => {
  return (
    <div className='pt-10'>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-10 px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6 pt-10">
      
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">
          Submit Your Listing Today!
        </h2>
        <p className="text-sm text-gray-200 mt-2">
          Explore some of the best tips from around the city from our partners and friends.
        </p>
      </div>

      <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
        Submit Now
      </button>

    </div>
          <div className="bg-black text-white px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
{
    footer.map((item)=>{
        return(
            <>
<FooterCard key={item.id} item={item}/>
            </>
        )
    })
}
</div>
    </div>
  )
}

export default FooterSection
