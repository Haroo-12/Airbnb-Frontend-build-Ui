import React, { useContext, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from '../Components/Button'
import { useAnimation } from '../Context/AnimationProvider'
import { useGSAP } from '@gsap/react'
import { BsList } from "react-icons/bs";
import { IoIosClose } from "react-icons/io";
const Navbor = () => {
let logoref = useRef()
let tl = useAnimation();
let animatenavref = useRef();
let navref = useRef()
  useGSAP(()=>{
tl.from(logoref.current,{
      y : 100,
      opacity : 0,
      ease : "power4.out",
      duration : 0.5,
    })
tl.from(animatenavref.current.children,{
  y :-50,
  opacity :0,
  ease : "power4.out",
  stagger : 0.2,
  duration : 0.2,
    })
 tl.add("navEnd")
  },{scope : navref})
    let navborLink = [
        {
to : "/",
Name : "Home",
        },
        {
to : "/about",
Name : "About",
        },
        {
            to : "/contact",
            Name : "Contact",
        },
        {
            to : "/blog",
            Name : "Blog"
        }
    ]
let [nav ,setnav] = useState(true)
  function handleNav(){
    if(nav === true){
      setnav(false)
    }else{
      setnav(true)
    }
  }
  return (
    <div className='fixed flex sm:flex-col flex-col justify- items-center gap-7 top-0 left-0 w-full z-50 lg:flex lg:flex-row lg:justify-between  bg-white'>
      <div className={`${nav ? "hidden sm:hidden" : "sm:flex flex"} lg:block  m-2 text-4xl `}>
        <h1 className='text-4xl font-bold' ref={logoref}> <span className='text-orange-500 font-bold'>Airbnb</span> LLC </h1>
      </div>
      <div className={` ${nav ? "hidden sm:hidden gap-9" : "lg:flex lg:flex-row sm:flex flex-col gap-9" }  lg:flex lg:gap-12 sm:gap-14 gap-9 m-2 p-2`  } ref={animatenavref}>
        {
            navborLink.map((elem ,index)=>{
          return(
            <div key={index} className='font-bold cursor-pointer flex flex-col gap-7 lg:p-0 p-3'>
<NavLink to={elem.to} className={({isActive})=>    isActive
          ? "text-orange-500 "
          : "text-gray-700"}>{elem.Name}</NavLink>
            </div>
    
          )
            })
        }
      </div>
      <div className= {` ${nav ? "hidden sm:hidden" : "lg:flex lg:flex-row sm:flex flex-col"}  lg:flex`}>
     <Button text="+ Create Account" className=""/>
      </div>
      <div className={`flex justify-end items-end self-end fixed  lg:hidden sm:flex  flex-col `} onClick={()=>{handleNav()}}>
{
  nav ? <BsList className='text-orange-500 text-4xl cursor-pointer'/> :
  <IoIosClose className='text-orange-500 text-4xl cursor-pointer'/>
}
      </div>
    </div>
  )
}
export default Navbor
