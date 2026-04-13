import React from 'react'

const FooterCard = ({ item }) => {
  return (
    <div>

      {/* Title */}
      <h3 className="font-semibold mb-4">{item.label}</h3>

      {/* Items */}
      <div className="space-y-3 text-gray-300 text-sm">
        {item.items.map((data, i) => {
          const Icon = data.icon;

          return (
            <div key={i} className="flex gap-3 items-start">
              
              {Icon && <Icon className="mt-1" />}
              <p>{data.text}</p>

            </div>
          )
        })}
      </div>

    </div>
  )
}

export default FooterCard