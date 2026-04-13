import React from "react";

const TestomanialCards = ({ testimonial }) => {
  return (
    <div className="flex justify-center items-center  gap-6 bg-white p-6 rounded-xl shadow-md flex-col ">

      
      <div className="w-20 h-20 flex  flex-shrink-0 text-center">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-full h-full rounded-full object-cover"
        />
      </div>

      <div className="flex justify-center items-center flex-col">
        <h3 className="text-lg font-semibold">{testimonial.name}</h3>
        <p className="text-sm text-gray-500">{testimonial.role}</p>
        <p className="text-gray-600 mt-2">{testimonial.text}</p>
      </div>

    </div>
  );
};

export default TestomanialCards;