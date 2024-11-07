import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'



const Layout = ({children}) => {
  return (
    <div>
      <Navbar/>
      <div className='min-h-[70vh]'>{children}</div>
      <Footer/>
    </div>
  )
}

export default Layout