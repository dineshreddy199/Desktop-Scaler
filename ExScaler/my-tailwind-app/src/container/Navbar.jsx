import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex boarder space-x-8 items-center pl-3 p-4'>
        <img src='' alt='NAV Image'/> 
        <Link to='/' className='text-blue-500 font-3xl font-bold'>Movies</Link>
        <Link to='/WatchList' className='text-blue-500 font-3xl font-bold'>WatchList</Link>
    </div>
    
  )
}

export default Navbar