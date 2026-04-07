import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/home'
import MyWorks from './Pages/myWorks'
import TattooIdeas from './Pages/tattooIdeas'
import Appointment from './Pages/appointment'
import Contact from './Pages/contact'
import About from './Pages/about'
import TattooDetails from './Pages/TattooDetails'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='bg-black text-white min-h-screen'>
      <div className='max-w-[1280px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-8'>
        <NavBar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/myWorks' element={<MyWorks />} />
          <Route path='/tattooIdeas' element={<TattooIdeas />} />
          <Route path='/appointment' element={<Appointment />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/about' element={<About />} />
          <Route path='/tattoo/:id' element={<TattooDetails />} />
        </Routes>
        <Footer />
      </div>
    </div>
  )
}

export default App