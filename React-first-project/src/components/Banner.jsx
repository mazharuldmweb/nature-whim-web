import React from 'react'

const Banner = () => {
  return (
    <div className='bg-[url(./assets/Banner.jpg)] py-70 bg-no-repeat bg-center bg-cover'>


        <div className=' mx-auto flex flex-col items-center'>
        
        <h1 className='text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4 drop-shadow-sm'>Bring Nature Closer to Your Life</h1>
        
        <p className='text-base md:text-lg text-slate-800 font-medium mb-8 max-w-lg drop-shadow-xs'>Explore our handpicked collection of 100% natural and eco-friendly products crafted just for your well-being.</p>
        
        <button className='bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition duration-300 transform hover:scale-105 cursor-pointer'>Explore More</button>
    
    
    </div>
        </div>
  )
}

export default Banner