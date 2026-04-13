import React from 'react'

const Paragraph = ({ text, className = "" }) => {
  return (
    <div>
      <p className={`font-bold te ${className}`}>{text}</p>
    </div>
  )
}

export default Paragraph
