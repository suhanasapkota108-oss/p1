import React from 'react'
import fruit1 from "../../assets/fruit1.png"
import fruit2 from "../../assets/fruit2.png"
import fruit3 from "../../assets/fruit3.png"



let ServicesData = [
{ id:1,
  image: fruit1,
  title: "Orange Juice, Nature's Muse",
  subtitles:" Flavor Burst You Can’t Refuse ",
  aosDelay:"300"
},
{ id:2,
  image: fruit2,
  title: "Refresh & Express",
  subtitles:"Juicy Joy You’ll Cherish ",
  aosDelay:"300"
},
{ id:3,
  image: fruit3,
  title: "Fresh Fruit, Sweet Pursuit",
  subtitles:" Flavor Song That’s Absolute ",
  aosDelay:"300"
},
];

function Services() {
  return (
    <div className="container my-16 space-y-4">
      <div className='text-center max-w-lg mx-auto space-y-2'>
      {/* header section */}
      <h1 className='text-3xl font-bold text-dark'>
        Fresh and <span className="text-orange-400"> Tasty fruits</span>{""}
        </h1>
        <p className="text-sm opacity-60">
Oranges are rich in vitamin C, which boosts immunity, supports healthy skin, and helps the body heal. They’re also refreshing, hydrating, and full of antioxidants.

        </p>
    </div>
    {/* card section */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {ServicesData.map(({id, image, title, 
      subtitles, 
      aosDelay})=>(
        <div key={id} 
        data-aos="fade-up" 
        data-aos-delay={aosDelay}
        className='p-4 text-center space-y-6'>
          <img src={image} alt="" className="max-w-[200px]  h-[200px] mx-auto
           hover:scale-110 
          duration-300 img-shadow2"/>
          <div className="space-y-2">
            <h1 className='text-2xl font-bold text-orange-400'>{title}</h1>
            <p className='text-dark'>{subtitles}</p>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}

export default Services
