import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full flex justify-between h-15 px-5 items-center bg-gray-200'>
        <div className='w-[10%] flex items-center h-full'>
            <h1 className='font-bold text-zinc-800'>LOGO</h1>
        </div>
        <div className='w-[50%]'>
            <ul className='w-full flex gap-6 list-none items-center h-full text-zinc-800 font-medium cursor-pointer'>
                <li>HOME</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
        </div>  
    </div>
  )
}

export default Navbar