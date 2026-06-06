import React from 'react'
import CardImage from "../assets/organic.png"
import Btn from './Btn'

const Card = () => {
  return (
    <div className='w-full sm:w-72 lg:w-80 p-6 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center'>
        
        <div className="w-28 h-28 mb-6 flex items-center justify-center">
            <img src={CardImage} alt="Organic Solution" className="w-full h-full object-contain" />
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 drop-shadow-sm">
            100% Organic Solutions
        </h2>
        
        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 max-w-xs">
            Pure and fresh products directly sourced from carefully managed natural gardens for your well-being.
        </p>

        <Btn className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-300 cursor-pointer">
            Shop Fresh
        </Btn>
    </div>
  )
}

export default Card