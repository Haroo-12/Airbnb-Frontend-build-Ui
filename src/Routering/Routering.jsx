import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '../Layout/Layout'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Blog from '../Pages/Blog'
import Contact from '../Pages/Contact'
import Discover from '../InsidePages/Discover'
// import Exceptional from '../InsidePages/Exceptional'
import Special from '../InsidePages/Special'
import ContactInside from '../InsidePages/ContactInside'
import Books from '../InsidePages/Books'
import Exceptional from '../InsidePages/Exceptional'
import Corporate from '../InsidePages/Corporate'
import DiscoverLayout from '../Layout/DiscoverLayout'

const Routering = () => {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        { path: "blog", element: <Blog /> },
        { path: "contact", element: <Contact /> },
    {
  path: "discover",
  element: <DiscoverLayout />,
  children: [
    { index: true, element: <Discover /> }, 
    { path: "book", element: <Books /> },
    { path: "exceptional", element: <Exceptional /> },
    { path: "special", element: <Special /> },
    { path: "contactinside", element: <ContactInside /> },
    { path: "corporate", element: <Corporate /> }
  ]
}
      ]
    }
  ])

  return <RouterProvider router={routers} />
}

export default Routering