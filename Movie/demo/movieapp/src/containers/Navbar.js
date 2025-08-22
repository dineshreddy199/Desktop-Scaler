import logo from './logo512.png'
import React from 'react';
import '../CssFolders/Navbar.css';
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
      <div className='App1'>
        <img src="https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940" alt='NAV Image' className='image'/> 
        <Link to='/' className='links'>Movies</Link>
        <Link to='/watch' className='links'>WatchList</Link>
     </div>
  
  )
}

export default Navbar