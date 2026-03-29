import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-[#21104D] flex items-center justify-between px-4 h-15 text-xl text-white mask-radial-from-neutral-100'>
        <div className='logo font-bold text-3xl'>
            <span className='text-purple-500'>&lt;</span>
            Pass
            <span className='text-purple-500'>Go&gt;</span>
        </div>
        <ul>
            <li className='flex gap-4 space-x-4'>
                <a className='hover:font-bold' href="/">
                    Home
                </a>
                <a className='hover:font-bold' href="/about">
                    About
                </a>
                <a className='hover:font-bold' href="/contact">
                    Contact
                </a>
                <a className='hover:font-bold' href="https://github.com/CRYBABY8BHUVI/Password-manager">Github</a>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar