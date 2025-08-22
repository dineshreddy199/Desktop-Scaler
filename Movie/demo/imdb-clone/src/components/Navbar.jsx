import React from 'react'
import netflixLogo from "https://cdn-images-1.medium.com/max/1200/1*ty4NvNrGg4ReETxqU2N3Og.png"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex boarder space-x-8 items-center pl-3 p-4'>
        <img src={netflixLogo} alt='NAV Image'/> 
        <Link to='/' className='text-blue-500 font-3xl font-bold'>Movies</Link>
        <Link to='/WatchList' className='text-blue-500 font-3xl font-bold'>WatchList</Link>
    </div>
    
  )
}

export default Navbar