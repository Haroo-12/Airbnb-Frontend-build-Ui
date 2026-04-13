import React from 'react'
import {cities} from '../ArraysCode/cities.js'
import CityCard from './CityCard.jsx'
console.log(cities)
const CityListingsSection = () => {
  return (
    <div>
  <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          The Most Popular Things to Do in the City
        </h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Discover some of the most popular listings in New York on user reviews and ratings.
        </p>
      </div>

      {/* Custom Layout */}
      <div className="flex flex-col gap-6">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row gap-6 h-64 md:h-80">
          <CityCard city={cities[0]} className="w-full md:w-[35%]" />
          <CityCard city={cities[1]} className="w-full md:w-[65%]" />
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row gap-6 h-64 md:h-80">
          <CityCard city={cities[2]} className="w-full md:w-[65%]" />
          <CityCard city={cities[3]} className="w-full md:w-[35%]" />
        </div>

      </div>
    </section>
    </div>
  )
}

export default CityListingsSection

