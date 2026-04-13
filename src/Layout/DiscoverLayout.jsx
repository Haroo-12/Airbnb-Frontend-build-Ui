import React from 'react'
import Hero from './Hero'
// import Discover from '../InsidePages/Discover'
import { Outlet } from 'react-router-dom'
import NAvDiscover from './NAvDiscover'

const DiscoverLayout = () => {
  return (
    <div>
    <Hero/>
    <NAvDiscover/>
    {/* <Discover/> */}
    <Outlet/>
    </div>
  )
}

export default DiscoverLayout
