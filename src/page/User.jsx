
import Layout from '@/shared/Layout'
import React from 'react'

const User = () => {
  return (
   <Layout>
    <div className='bg-orange-600 w-[100vw] h-[100px] relative'>
       <h1 className='text-white text-2xl font-normal pt-4 px-[80px]'>My Account</h1>
       <div className='text-white  font-normal  px-[80px]'><span className='text-black'>My account</span> | Edit Profile</div>
    </div>
   </Layout>
  )
}

export default User