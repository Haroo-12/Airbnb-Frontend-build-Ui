import React, { use, useRef } from 'react'
import Routering from './Routering/Routering'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { AnimationProvider, useAnimation } from './Context/AnimationProvider'
import { BrowserRouter } from 'react-router-dom'
import MainApp from './MainApp'
const App = () => {
   
 return (
    <div className='w-full'>



     <AnimationProvider>
      <MainApp/>
     </AnimationProvider>



    </div>
  )
}

export default App
