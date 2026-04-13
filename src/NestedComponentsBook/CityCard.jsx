import React from 'react'
import { cities } from '../ArraysCode/cities';
console.log(cities[0].image)
const CityCard = ({ city, className }) => {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden shadow-md group cursor-pointer ${className}`}
    >
      <img
        src={city.image}
        alt={city.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="text-lg md:text-xl font-semibold">{city.name}</h3>
        <p className="text-sm opacity-90">{city.listings} Listings</p>
      </div>
    </div>
  );
};

export default CityCard

