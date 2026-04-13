import React from "react";
import { Heart, icons, Search } from "lucide-react";
// import Property from '../NestedComponents/Property.js'

const PropertyCard = ({property}) => {
 
  return (
 <div className="bg-white rounded-2xl shadow-md overflow-hidden w-[100%]">
    
      <div className="relative">
        <img src={property.image} className="w-full h-64 object-cover" />

        <div className="absolute top-3 left-3 bg-gray-700 text-white text-xs px-3 py-1 rounded-full">
          {property.status}
        </div>

        {property.featured && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
            Featured
          </div>
        )}

        <div className="absolute bottom-3 left-3 text-white text-sm flex items-center gap-1">
          {"⭐".repeat(property.rating)}
          <span className="text-xs ml-1">
            ({property.reviews})
          </span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <h3 className="text-lg font-semibold">{property.name}</h3>
        <p className="text-gray-500 text-sm">{property.description}</p>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>📞 {property.phone}</span>
          <span>🌎 {property.location}</span>
        </div>

        <div className="flex justify-between pt-3 border-t">
          <span className="text-gray-500 text-sm">Properties</span>

          <div className="flex gap-3">
            <Search className="w-5 h-5 text-gray-500" />
            <Heart className="w-5 h-5 text-gray-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;