import React from 'react'
import banner from "../../assets/banner.jpg";
import logo1 from "../../assets/logo1.jpg";
import logo2 from "../../assets/logo2.jpg";

let bannerStyle = {
backgroundImage: `url(${banner})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100%",
};


function Appbanner() {
    return (
        <>
            <div className='container mt-8'>
                <div
                    style={bannerStyle}
                    className='sm:min-h-[300px] sm:flex sm:justify-center
                     sm:items-center rounded-xl ml-7 mr-30'>
                        <div>
                    <div className='space-y-6 max-w-xl mx-auto'>
                        <h1 className='text-2xl text-center 
                        sm:text-4xl font-semibold'>Download the app</h1>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="300"
                            className='text-center sm:px-20'
                        >
                            Lorem ipsum dolor sit amet consectetur 
                            adipisicing elit. Molestiae?{""}
                        </p>
                        {/* image link */}
                        <div className='flex justify-center items-center gap-4'>
                            <a href="#">
                                <img src={logo1} alt="" 
                                className='max-w-[120px] md:max-w-[200px]' />
                            </a>
                             <a href="#">
                                <img src={logo2} alt=""
                                className='max-w-[120px] md:max-w-[200px]' />
                            </a>



                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Appbanner
