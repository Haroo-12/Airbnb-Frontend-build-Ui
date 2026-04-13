import React from "react";
// import PropertyCard from "./PropertyCard";
import { properties } from '../ArraysCode/Propert.js'
import PropertyCard from "./PropertyCard";
import CleanlinessSection from "./CleanlinessSection";


const PropertiesSection = () => {
  return (
    <section className="bg-gray-50 py-16 px-4">
   
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Explore Our Properties
        </h2>

        <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base mb-10">
          Browse our selection of premium rental accommodations, each thoughtfully designed
          to ensure a memorable stay. From modern townhouses to cozy apartments, we have
          something to suit every needs and preferences.
        </p>

        {/* Cards Grid */}
        <div className="gap-8 w-full flex justify-center items-center    ">
      {/* <PropertyCard/> */}
          <section>
      <div className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full flex justify-center ">
        {properties.map((item) => (
         <PropertyCard key={item.id} property={item}/>
        ))}
      </div>
    
    </section>
        </div>

      </div>
      {/* cleanlinessSection */}
      <div className="pt-20">
<CleanlinessSection/>
      </div>

    </section>
  );
};

export default PropertiesSection;