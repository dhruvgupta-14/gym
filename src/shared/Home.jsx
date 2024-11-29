import React, { useRef } from 'react'
import Navbar from './Navbar'
import Heropage from './Heropage'
import Slots from './Slots'
import Footer from './Footer'


const Home = () => {
  const scrollRef=useRef(null)
  const Scroll=()=>{
    scrollRef.current.scrollIntoView({behaviour:'smooth'})
  }
  return (

    <div className='overflow-x-hidden '>
      <Navbar/>
      <Heropage onScrollToSlots={Scroll}/>
      <div ref={scrollRef}> 
        <Slots />
      </div>
      <Footer/>
    </div>
 

  )
}

export default Home