import React from 'react'

const FeatureCard = ({ Icon, title, description }) => {
  return (
    <div>
  
    <div className="w-[400px] bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-md transition duration-300">
      
      {/* Icon */}
      <div className=" h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-orange-500" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed">
        {description}
      </p>

    </div>
    </div>
  )
}

export default FeatureCard