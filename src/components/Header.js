import React from 'react'
import logo from "../assets/ytube_logo.png"
import slogo from "../assets/sidebar_logo.png"
import ulogo from "../assets/user_icon.png"
import { useDispatch } from 'react-redux'
import { toggleSidebar } from '../utils/sidebarslice'

const Header = () => {

  const dispatch = useDispatch();  
  //const isSideOpen = useSelector((store) => store.sidebar.isSideOpen);

  return (
    <div className="
      flex 
      justify-between 
      items-center 
      px-4 
      py-2 
      shadow-md 
      bg-white 
      sticky 
      top-0 
      z-20
    ">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <img
          onClick={() => dispatch(toggleSidebar())}
          className="h-7 cursor-pointer"
          alt="sidebar-toggle"
          src={slogo}
        />

        <img className="h-7" alt="logo" src={logo} />
      </div>

      {/* CENTER */}
      <div className="flex w-[500px]">
        <input
          className="
            border 
            border-gray-400
            focus:border-blue-500
            px-4 
            py-1.5 
            outline-none 
            h-10
            w-full
            rounded-l-full
            bg-gray-100
          "
          type="text"
          placeholder="Search"
        />
        <button 
          className="
            h-10 
            px-4 
            border 
            border-gray-400 
            rounded-r-full 
            bg-gray-100 
            hover:bg-gray-200
          "
        >
          🔍
        </button>
      </div>

      {/* RIGHT */}
      <img className="h-8 cursor-pointer" alt="icon" src={ulogo} />
    </div>
  )
}

export default Header;
