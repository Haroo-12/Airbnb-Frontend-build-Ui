import React from 'react'
import { testimonials } from "../ArraysCode/testomanials.js";
import TestomanialCards from './TestomanialCards'
const TestominialsSection = () => {
  return (
    <div>
      <div className="text-center mb-16 pt-15">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Testimonials From Our Customers
          </h2>
          <p className="text-gray-500 text-lg">
            Lorem ipsum dolor sit amet elit, sed do eiusmod tempor
          </p>
        </div>
        <div>
{
<div className="flex flex-col sm:flex-col lg:flex-row  gap-8">
  {testimonials.map((testimonial) => (
    <TestomanialCards key={testimonial.id} testimonial={testimonial} />
  ))}
</div>
}
        </div>
    </div>
  )
}

export default TestominialsSection
