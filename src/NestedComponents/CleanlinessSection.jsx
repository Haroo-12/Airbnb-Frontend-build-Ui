import React from "react";
import cleanliness from '../assets/Images/cleanliness.webp'
const CleanlinessSection = () => {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-10 lg:px-20 pt-10">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Image */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src={cleanliness}
              alt="Cleanliness"
              className="w-full h-[320px] md:h-[400px] object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            Our Commitment to Cleanliness
          </h2>

          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            At Crawford's Company LLC Airbnb, your safety and comfort are our top priorities. 
            We are committed to maintaining the highest standards of cleanliness and hygiene in all 
            of our properties. From rigorous cleaning protocols to enhanced sanitation measures, 
            rest assured that our properties are thoroughly sanitized and prepared for your arrival. 
            Learn more about our commitment to cleanliness and how we’re ensuring a safe and 
            enjoyable stay for all our guests.
          </p>
        </div>

      </div>
    </section>
  );
};

export default CleanlinessSection;