import React from 'react'
import logo from "../assets/logo.jpg"
import Btn from './Btn'

const NavBar = () => {
    return (
        <>
            <nav className=' bg-green-100 h-32'>
                <div className="container"> 
                    <div className='flex gap-25 justify-between items-center'>
                <div className='w-35'>
                    <img src={logo} alt="" />
                </div>
                <ul className='flex gap-20 font-medium text-lg'>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Gallery</li>
                </ul>
                <Btn>Contact</Btn>
                    </div> 
                </div>
            </nav>


        </>
    )
}

export default NavBar