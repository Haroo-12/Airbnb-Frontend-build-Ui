import React from 'react'

const Button = ({text ,className=""}) => {
  return (
    <div>
  <button
  className={`font-bold m-2 text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl px-4 py-3 
  cursor-pointer hover:bg-orange-600 transition-all duration-200 
   shadow-black/20 hover:scale-105 ${className}`}
>
  {text}
</button>
    </div>
  )
}

export default Button
