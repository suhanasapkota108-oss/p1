import React from 'react'
import Worldmap from "../../assets/Worldmap.jpg"

function Ourstore() {
  return (
    <>
      <div className='container my-36'>
<div className="grid grid-cols-1 sm:grid-cols-3
gap-8 place-items-center">
{/* text-content section */}
<div className="space-y-7 ml-[30px]">
    <h1 className='text-3xl text-dark
     font-bold font-serif '>
        Where to buy our products?</h1>
    <div className='items-center'>
        <input type="text"
         placeholder='Place'
 className='input-style w-full bg-gray-200 border 1px
  border-gray-300 rounded-[10px] 
  p-2 focus:outline-none' />
    </div>
    <button className='bg-orange-600 hover:bg-orange-700 text-white text-xl px-10 py-2 rounded-3xl'>Search</button>
</div>
{/* map */}
<div className='cols-span-2' >
    <img src={Worldmap} alt="" className="w-[700px] sm:w-[500px] mr-0 ml-90" />
</div>


</div>
      </div>
    </>
  )
}

export default Ourstore
