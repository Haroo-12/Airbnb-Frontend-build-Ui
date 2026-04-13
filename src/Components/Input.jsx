import React from 'react'
import { CiSearch } from "react-icons/ci";
import { useAnimation } from '../Context/AnimationProvider';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
const Input = () => {
    let inputref = useRef();
    let tl = useAnimation()
    useGSAP(()=>{
        tl.from(inputref.current,{
            y : 50,
            opacity : 0,
            ease : "power4.out",
            duration : 0.5,

        } ,"homeEnd")
        .add("inputEnd")
},{scope : inputref})
  return (
    <div className='w-[100%] sm:w-[100%] lg:w-[50%] h-[70px] flex  justify-between items-center bg-white text-black border-1 rounded-4xl  mt-2 border-gray-400' ref={inputref}>
   <div className='w-[55%]  border-r-1 border-gray-100 flex justify-start items-center gap-2 p-2 rounded-l-4xl'>
   <span className='font-bold p-4'> what</span>
      <input type="text" placeholder='Ex shopping resturant' className='px-4 py-3 w-[70%] border-1 border-gray-400 rounded-4xl' />
   </div>
   <div className='w-[45%] flex justify-start items-center gap-2 p-2 rounded-r-4xl'>
  <span className='font-bold p-4'>where</span> 
  <select name="" id="" className=' w-[50%]'>
    <option value="">Midolathian</option>
    <option value="">Richmond</option>
    <option value="">Virginia Beach</option>
  </select>
  <div className='w-[50px] h-[50px] bg-gradient-to-r from-orange-500 rounded-full to-orange-600  font-extrabold flex justify-center items-center cursor-pointer'>
<CiSearch className='text-2xl font-extrabold text-white  '/>
  </div>
   </div>
    </div>
  )
}

export default Input
