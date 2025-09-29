import React from 'react'
import Weather from '../src/Component/Weather/Weatherhead'
import Register from '../src/Component/Login/Register.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../src/Component/Home/Home.jsx'





export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<Register />} />
          <Route path='/weather' element={<Weather />} />
          <Route path='/' element={<Home />} />

        </Routes>
      </BrowserRouter>
      {/* <Register /> */}
    </>
  )
}
