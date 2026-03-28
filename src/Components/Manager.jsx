import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import visible from '../assets/visible.png'
import Invisibe from '../assets/not_visible.png'
const Manager = () => {
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(true);
  const ShowPassword = () => { 
    setIsVisible(prev => !prev);
  }
  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
      <div className="container mx-auto  max-w-4xl rounded-3xl">
        <h1 className='text-4xl  font-bold text-center'>
          <span className='text-purple-500'>&lt;</span>
          <span className='text-white'>Pass</span>
          <span className='text-purple-500'>Go&gt;</span>
        </h1>
        <p className='text-purple-400 text-center text-xl'>Your own password manager</p>
        <div className="text-white flex flex-col p-4 gap-4 items-center">
          <input placeholder='Enter website URL' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type="text" name="" id="" />
          <div className="flex w-full gap-7">
            <input placeholder='Enter the username' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type="text" name="" id="" />
            <div className="relative w-full gap-7">
              <input placeholder='Enter the password' className="rounded-full border border-purple-300 w-full p-4 py-1 text-purple-500" type={isVisible ? "text" : "password"} name="" id="" />
              <span className='absolute right-3 top-1 cursor-pointer' onClick={ShowPassword}><img ref={ref} src={isVisible ? visible : Invisibe}  alt="Toggle visibility" /></span>
            </div>
          </div>
          <button className='bg-purple-900 gap-2 p-1.5 rounded-full w-1/5 flex items-center border-blue-300 justify-center font-bold text-purple-400 hover:bg-purple-800 hover:border-2
           '>
            <lord-icon
              src="https://cdn.lordicon.com/wjyqkiew.json"
              trigger="morph"
              stroke="bold"
              state="morph-check">
            </lord-icon>
            Add Password</button>
        </div>
      </div>

    </>
  )
}

export default Manager
