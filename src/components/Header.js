import React from 'react'
import logo from "../assets/ytube_logo.png"
import slogo from "../assets/sidebar_logo.png"
import ulogo from "../assets/user_icon.png"
const Header = () => {
  return (
    <div className='flex  justify-between m-5 shadow-xl p-6 ml-0'>
        <div className='flex'>
            <img className="h-8 " alt="img" src={slogo}></img>
            <img className="h-8 ml-5" alt="logo" src={logo}></img>
        </div>
         
        <div className='flex'>
            <input  className="border border-gray-700 focus:border-[2px]  focus:border-cyan-700 px-3 py-1  outline-none h-8 w-[400px] rounded-l-full" type='text' placeholder='search' ></input>
            <button className="h-8 border border-stone-800 rounded-r-full px-3" >search</button>
        </div>
        
        <img className="h-7 " alt="icon" src={ulogo}></img>


    </div>
  )
}

export default Header