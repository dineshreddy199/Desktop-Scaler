import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import WatchList from './components/WatchList'
import Movies from './components/Movies'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar/>
         <Routes>
            <Route path='/' element={<Movies/>}/>
            <Route path='/WatchList' element={<WatchList/>}/>
          </Routes>
      </BrowserRouter>     

    </>
  )
}

export default App
