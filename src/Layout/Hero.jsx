import React from 'react'
import Heading from "../Components/Heading";
import Paragraph from "../Components/Paragraph";
import Input from "../Components/Input";
import { useGSAP } from "@gsap/react";
import { useAnimation } from "../Context/AnimationProvider";
import { useRef } from 'react';
import Front  from '../assets/Images/Front.webp';
const Hero = () => {
    let tl = useAnimation();
let Containerref = useRef()
  useGSAP(()=>{
    tl.from(".home-h1",{
      y : 50,
      opacity : 0,
      ease : "power4.out",
      stagger : 0.2,
      duration :0.3,
    } , "navEnd")
    tl.add("homeEnd")
  },{scope : Containerref})
  return (
    <div>
       <div className="w-full min-h-screen relative pt-[80px]">
 <img
  src={Front}
  alt="bg"
  loading="eager"
  className="absolute inset-0 w-full h-full object-cover"
/>
<div className='bg-black/50 inset-0 absolute'></div>
    <div className="relative z-10 w-full flex flex-col items-center justify-center min-h-screen  text-white px-4 text-center" ref={Containerref}>
  <Heading 
  text="Welcome to Crawfords Company" 
  className="home-h1 text-2xl sm:text-3xl md:text-5xl m-1 text-white p-1"
/>

<Heading 
  text="Airbnb LLC" 
  className="home-h1 text-2xl sm:text-3xl md:text-5xl text-white m-1"
/>

<Paragraph 
  text=" Discover Your Perfect Retreat In Midolathian" 
  className="home-h1 p-3 sm:p-5 text-sm sm:text-base md:text-lg"
/>

<Input/>


       </div>
 </div>
    </div>
  )
}

export default Hero
