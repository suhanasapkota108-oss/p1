import React from 'react'
import { FaHamburger } from "react-icons/fa";

function Navbar({sidebar, setSidebar}) {
  return (
    <div className='absolute top-0 left-0 right-2 w-full py-2 px-3 text-white z-20'>
      <div className="container">
        <div className="flex items-center justify-between">
          {/* logo section */}
          <h1 className='text-5xl font-bold uppercase'>
            Orange 
            <span className='font-normal text-3xl'>Mint</span>
            </h1>
{/* Navlinks section */}
<ul className='flex space-x-7 ml-auto mr-40 text-xl'>
  <li>
    <a href="#">Home</a>
  </li>
  
  <li>
    <a href="#">Our Store</a>
  </li>
  <li>
    <a href="#">Contact Us</a>
  </li>
</ul>

{/* Hamburger menu */}
<div onClick={() => setSidebar(!sidebar)}>
  <FaHamburger className='text-3xl cursor-pointer'/>
</div>




        </div>
      </div>
    </div>
  )
}

export default Navbar
