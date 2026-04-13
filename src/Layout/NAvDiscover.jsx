import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaHome,
  FaCalendarAlt,
  FaCampground,
  FaTag,
  FaBuilding,
  FaHeadset
} from "react-icons/fa"

const NAvDiscover = () => {

       let links = [
      {
        to: "/discover",
        Name: "Discover Our Properties",
        icon: <FaHome />
      },
      {
        to: "/discover/book",
        Name: "Book with Confidence",
        icon: <FaCalendarAlt />
      },
      {
        to: "/discover/exceptional",
        Name: "Exceptional Hospitality",
        icon: <FaCampground />
      },
      {
        to: "/discover/special",
        Name: "Special Offers & Deals",
        icon: <FaTag />
      },
      {
        to: "/discover/corporate",
        Name: "Corporate Stays",
        icon: <FaBuilding />
      },
      {
        to: "/discover/contactinside",
        Name: "Contact Us",
        icon: <FaHeadset />
      }
    ];
  return (
    <div>
              <div className="w-full flex flex-wrap justify-center sm:flex-wrap  pt-10">
{
 
    
  
  links.map((item, index) => (
  <div key={index} className="w-[180px]  m-3 flex gap-5">
  <div className="w-full h-[170px] bg-white border border-gray-200 m-2 rounded flex justify-center items-center ">
<Link to={item.to}>
    <div className="text-3xl p-4 text-orange-500 w-full text-center flex justify-center">
      {item.icon}
    </div>
    <h3 className="font-bold text-center p-4">{item.Name}</h3>
  </Link>
  </div>
  </div>
))
}
</div>
    </div>
  )
}

export default NAvDiscover
