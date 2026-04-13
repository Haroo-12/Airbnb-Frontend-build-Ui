import React from 'react'

const ExceptionCard = ({item}) => {
    const PersonIcon = item. PersonIcon
    const DateIcon = item.DateIcon
  return (
    <div className='w-full gap-4 flex justify-center flex-wrap pt-10'>
    <div className='w-[380px] bg-white border-gray-300 shadow-xl flex justify-center items-center flex-col rounded m-2'>
<div className='w-[90%] h-[200px] bg-gray-200 mt-4 rounded'>
    <img src={item.image} alt="" className='w-full h-full rounded'/>

</div>
<div className='w-[90%] '>
 <div className='flex w-full justify-between items-center pt-6'>

       <div className='flex '>
              <span className='p-1 font-bold'>
    <PersonIcon className="text-xl text-orange-500" />
   </span>
     

        <span className='p-1 '>{item.insthan }</span>
    </div>


    <div className='flex'>
   <span className='p-1 font-bold'>
    <DateIcon className="text-xl text-orange-500" />
   </span>
        <span className='p-1 '>{item.date}</span>
    </div>
</div>
<h2 className='p-2 font-normal text-xl'>{item.heading}</h2>
 
</div>
    </div>
    </div>
  )
}

export default ExceptionCard
