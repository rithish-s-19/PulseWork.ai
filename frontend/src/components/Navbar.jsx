import React from 'react'
import { Link } from 'react-router-dom'


function Navbar() {
    return(
           <nav className='bg-sky-300 border-b border-gray-200 px-6 py-4 flex items-center justify-between'>
                <div> <h1 className='text-xl font-bold cursor-pointer'>Student Management System</h1>
                </div>
                <div className='flex flex-row-1 gap-4'>
                <Link to='/login' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'>Login</Link>
                <Link to ='/' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'>Dashboard</Link>
                <Link to='/about' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'> About </Link>
                <Link to='/help' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'> Help </Link>
                <Link to='/register' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'> Register </Link>
                </div>
            </nav>
    )
}

export default Navbar