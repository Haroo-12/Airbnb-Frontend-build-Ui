import React from 'react'
import { Outlet } from 'react-router-dom'
// import Books from './Books';
import InnerDiscover from './InnerDiscover';
import Books from './Books';
import Corporate from './Corporate';
// import Testimonials from '../Testimonials/testimonials';
import TestominialsSection from '../NestedComponentsTestomanials/TestominialsSection';
import Exceptional from './Exceptional';
import FooterSection from '../NestedComponentsFooter/FooterSection';
// import NAvDiscover from '../Layout/NAvDiscover';
const Discover = () => {
  return (
    <div className='pt-20'>

{/* inner //discover pages */}

      <InnerDiscover/>
     <Books/>
     <Corporate/>
     <TestominialsSection/>
     <Exceptional/>
     <FooterSection/>
    </div>
  )
}

export default Discover
