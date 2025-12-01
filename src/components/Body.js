import React from 'react'
import Sidebar from './Sidebar'
import VideoContainer from './VideoContainer'
import ButtonList from './ButtonList'
import { Outlet } from 'react-router-dom'
const Body = () => {
  return (
    <div className='flex'>
        <div className="flex">
      {/* LEFT Sidebar */}
      <Sidebar />

      {/* RIGHT Content (Categories + Videos) */}
      <div className="flex flex-col w-full">
        <ButtonList />

        <div className="mt-3 px-4">
          <Outlet />
        </div>
      </div>
    </div>
    </div>
     
  )
}

export default Body