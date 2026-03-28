import React from 'react'

const manager = () => {
  return (
    <>
      <div class="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
      <div className="container mx-auto bg-[#1D0F44] max-w-4xl">
        <div className="text-white flex flex-col p-4">
          <h1 className='text-4xl'>
            <span className='text-purple-500'>&lt;</span>
            Pass
            <span className='text-purple-500'>Go&gt;</span>
          </h1>
          <p>Your own password manager</p>
          <input className="rounded-full" type="text" name="" id="" />
          <div className="flex">
            <input type="text" />
            <input type="text" />
          </div>
        </div>
      </div>
    </>
  )
}

export default manager