import React from 'react'
import Navbar from './Navbar'
import Carousel from './carousel'
import About from './About'
import Product from './Product'
import Footer from './Footer'



export default function Home() {
  return (
    <div>
        <Navbar />
        <Carousel />
        <About />
        <Product />
        <Footer />
    </div>
  )
}
