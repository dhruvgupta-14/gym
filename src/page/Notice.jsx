import Layout from "@/shared/Layout";
import { Bell } from "lucide-react";
import React from "react";

const Notice = () => {
 
  const notices = [ {icon:Bell,heading:"Maintainance Notice",details:"Gym area will be closed for maintenance on Saturday.",date:"2024-01-15"}];
  // const notices=[]
  return (
    <Layout Layout navOpt="Home" navOpt2="Notices">
      
        {notices.length > 0 ? (
          <div className="w-full my-5 max-w-[1200px]  h-[300px] flex flex-col  bg-gray-50 rounded-xl">
           <h1 className="font-semibold text-[18px] sm:text-[20px] border-b-2  p-3 sm:p-5 text-gray-700">Latest Notices</h1>
           {
            notices.map((notice,index)=>
              (
                <div className="flex justify-between items-center py-8 px-6 border-b-2  hover:bg-gray-200 duration-200 gap-2" key={index}>
                <div className="flex gap-3 md:gap-5 items-center " >
                  {React.createElement(notice.icon)}
                  <div className="flex flex-col gap-1">
                  <h1 className="font-bold text-[14px] sm:text-[18px] text-nowrap">{notice.heading}</h1>
                  <p className="text-gray-600 text-12px sm:text-[16px] ">{notice.details}</p>
                  </div>
                </div>
                <div className="text-gray-600 font-light text-12px sm:text-[16px] text-nowrap">{notice.date}</div>
               </div>
              )
            )
           }
           
          </div>
        ) : (
          <div className="text-center w-full max-w-[1200px] h-[300px] flex items-center justify-center font-thin text-[24px] text-gray-600"><p>There are currently no notices</p></div>
        )}
    
    </Layout>
  );
};

export default Notice;
