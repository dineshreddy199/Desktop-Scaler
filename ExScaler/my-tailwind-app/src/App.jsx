import React from 'react'
import Navbar from './components/Navbar'
import WatchList from './components/WatchList'
import Movies from './components/Movies'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cards from '../../../Movie/demo/movieapp/src/containers/Cards'

function App() {

  return (
    <>
      {/* <BrowserRouter>
        <Navbar/>
          <Routes>
            <Route path='/' element={<Movies/>}/>
            <Route path='/WatchList' element={<WatchList/>}/>
          </Routes>
    
    </BrowserRouter> */}
    <Cards/>
    </>
  )
}

export default App
