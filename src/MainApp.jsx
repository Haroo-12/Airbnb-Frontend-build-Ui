import React, { useEffect } from 'react'
import { useAnimation } from './Context/AnimationProvider'
import Routering from './Routering/Routering'

const MainApp = () => {
const tl = useAnimation()
useEffect(()=>{
tl.play();
},[])
return(
    <Routering/>
)

}

export default MainApp
