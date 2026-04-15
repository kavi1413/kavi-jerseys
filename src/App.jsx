import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Jerseys from './Jerseys'
import Signedbats from './Signedbats' 
import Signedballs from './Signedballs'
import Aboutus from './Aboutus'
import Signin from './Signin'
import Shopenow from './Shopenow'


function App() {

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='Jerseys' element={<Jerseys/>}/>
        <Route path='Signedbats' element={<Signedbats/>}/>
        <Route path='Signedballs' element={<Signedballs/>}/>
        <Route path='Aboutus' element={<Aboutus/>}/>
        <Route path='Signin' element={<Signin/>}/>
        <Route path='Shopenow' element={<Shopenow/>}/>
      </Routes>
    </div>
  )
}

export default App
