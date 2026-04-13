import gsap from 'gsap'
import React, { createContext, useContext } from 'react'
import { useRef } from 'react'
const AnimationContext = createContext()
export const AnimationProvider = ({children}) => {
let tl = useRef(gsap.timeline({paused :true}))
  return (
    <div>
      <AnimationContext.Provider value={tl.current}>
        {children}
      </AnimationContext.Provider>
    </div>
  )
}

export const useAnimation = () => {
    return useContext(AnimationContext)
}