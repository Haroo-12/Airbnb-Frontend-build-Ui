import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbor from './Navbor'
import Hero from './Hero'
import NAvDiscover from './NAvDiscover'

const Layout = () => {
  return (
    <div>
  <div className='absolute z-20 w-full'>
      <Navbor/>
      </div>
      
      <Outlet/>

    </div>
  )
}

export default Layout
