import React, { useRef } from 'react'
import Navbar from './Navbar'
import Heropage from './Heropage'
import Slots from './Slots'
import Footer from './Footer'
import Cards from './Cards'


const Home = () => {
  const scrollRef=useRef(null)
  const Scroll=()=>{
    scrollRef.current.scrollIntoView({behaviour:'smooth'})
  }
  return (

    <div className='overflow-x-hidden bg-[#eff5fb] text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7]'>
      <Navbar/>
      <Heropage onScrollToSlots={Scroll}/>
      <div ref={scrollRef}> 
        <Cards />
      </div>
      <Footer/>
    </div>
 

  )
}

export default Home