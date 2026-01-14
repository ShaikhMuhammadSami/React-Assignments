import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='bg-black text-white py-4 flex flex-col justify-center items-center gap-3'>
        <div className='text-center text-3xl font-semibold'>
            <p>React Assignment</p>
        </div>
        <div className='flex flex-wrap justify-center gap-2 lg:gap-7 px-3 md:px-2 lg:w-[90%]'>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/'>React PlayGround</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment2'>Emoji Counter</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment3'>Mini Signup Form</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment4'>Todo App</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment5'>Component Composition</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment6'>ProductCard Generator</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment7'>Fake Store Viewer</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/assignment8'>Random Joke Generator</Link>
            <Link className='bg-[#f5f5f5] text-black text-[10px] md:text-[14px] font-semibold p-2 md:p-3 rounded-full active:scale-95' to='/finalproject'> Final Mega Project</Link>
        </div>
    </div>
  )
}

export default Navbar