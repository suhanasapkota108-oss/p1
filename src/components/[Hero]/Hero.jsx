import React, { useState } from 'react'
import OrangeImg from "../../assets/orangebg.png";
import Navbar from '../[Navbar]/Navbar';
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";



function Hero() {
  let [sidebar, setSidebar]=useState(false);
  return (
    <main className="md:px-12 md:py-6 bg-orange-600">
      <section className="relative min-h-[620px]
      bg-gradient-to-r from-orange-400 to-orange-700
      w-full md:rounded-xl shadow-md">
        <div className="container mx-auto p-3">
          {/* navbar */}
<Navbar sidebar={sidebar} setSidebar={setSidebar}/>

          {/* Hero section */}
          <div className="grid grid-cols-1 
          md:grid-cols-2 lg:grid-cols-3
          place-items-center min-h-[620px]">
            {/* text content section */}
            <div className='text-white mt-[100px]
            md:mt-0 p-4 space-y-4'>
              <h1 className='text-3xl pl-6
            md:pl-14'>01___________</h1>
              <h1 className='text-5xl font-bold uppercase
            text-shadow'>A Healthy fruit</h1>
              <p className='text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquid vero, laborum non in veritatis excepturi.</p>
              <button className='text-white font-semibold border border-white px-3 py-1 rounded-xl'>Send Enquiry</button>
            </div>
            {/* image section */}
            <div>
              <img src={OrangeImg} alt="orangeee"
                className="relative z-10 w-[400px] [filter:drop-shadow(12px_12px_8px_rgba(0,0,0,0.9))]"
              />
            </div>
            {/* blank div section */}
            <div className='md:hidden'></div>
          </div>
 </div>
 {/* background large text */}
 <h1 className="text-center text-[80px]
 sm:text-[120px] md:text-[150px]  text-white uppercase font-bold absolute bottom-0 w-full z-0 tetx-shadow">Orange</h1>
    
    {/* sidebar section */}
    {
      sidebar && (
        <div className='absolute top-0 right-0 w-[120px] h-full
         bg-gradient-to-b from-orange-600 to-orange-400 z-10'>
<div className='w-full h-full flex justify-center items-center'>
<div className='text-white flex flex-col justify-center items-center
gap-6'>
{/* line */}
<div className='w-[1px] h-[70px] bg-white'>
</div>
<div className='inline-block p-2 rounded-full border border-white cursor-pointer'>
  <FaTwitter
 className='text-2xl'/>
</div>
<div className='inline-block p-2 rounded-full border border-white cursor-pointer'>
  <FaFacebook className='text-2xl'/>
</div>
<div className='inline-block p-2 rounded-full border border-white cursor-pointer'>
  <FaTiktok
 className='text-2xl'/>
</div>
{/* line */}
<div className='w-[1px] h-[70px] bg-white'>
</div>




</div>
</div>
 </div>
      )
    }
    
    
      </section>
    </main>
  )
}

export default Hero
