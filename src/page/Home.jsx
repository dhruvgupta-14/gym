import Cards from '@/shared/Cards'
import Footer from '@/shared/Footer'
import Heropage from '@/shared/Heropage'
import Navbar from '@/shared/Navbar'
import Rules from '@/shared/Rules'
import React, { useRef } from 'react'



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
      <Rules></Rules>
      <Footer/>
    </div>
 

  )
}

export default Home