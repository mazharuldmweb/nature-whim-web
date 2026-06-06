import React from 'react'

const Btn = ({ children }) => {
  return (
    <button className='py-2 px-5 bg-purple-500 text-white rounded-2xl font-normal cursor-pointer hover:bg-purple-600 transition-all'>
       {children}
    </button>
  )
}

export default Btn