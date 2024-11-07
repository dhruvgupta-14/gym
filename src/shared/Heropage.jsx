import React from 'react'
import heropage from "@/assets/heroPageimg.avif"
import { Button } from '@/components/ui/button'
import { MoveDown } from 'lucide-react'
const Heropage = (props) => {
  return (
    <div className='w-[100vw] flex items-center justify-center  '>
       <img src={heropage} alt=""  className='w-[96vw]  border rounded-lg relative max-h-[85vh]'/>
       <div className="absolute  flex flex-col justify-center items-center space-y-8  rounded-lg p-4 text-center">
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
          Welcome <span className="text-orange-600">KGPIANS</span>
        </h1>
        <Button className="bg-orange-500 hover:bg-orange-700 flex items-center space-x-2" onClick={props. onScrollToSlots }>
          <span>Available Slots</span>
          <MoveDown />
        </Button>
      </div>
    </div>
  )
}

export default Heropage