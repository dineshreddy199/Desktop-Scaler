import React, { useRef } from 'react';
import './App.css'
import Navbar from './containers/Navbar'
import WatchList from './containers/WatchList'
import Movies from './containers/Movies'

// ✅ Import these from React Router
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className='App'>
      <BrowserRouter >
        <Navbar/>
         <Routes>
            <Route path='/' element={<Movies/>}/>
            <Route path='/watch' element={<WatchList/>}/>
          </Routes>
      </BrowserRouter>
            
    </div>
  );
}

export default App;
