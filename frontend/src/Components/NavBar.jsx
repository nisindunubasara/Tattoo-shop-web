import React, { useContext, useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../Context/shopContext'

const NavBar = () => {
  const [visible, setVisible] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const { search, setSearch } = useContext(ShopContext)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className='w-full flex items-center justify-between py-1 px-4 sm:px-6 md:px-8 lg:px-10 font-medium text-white '>
      <Link to='/' className='w-22 flex-shrink-0'>
        <img src={assets.logo} alt="logo" className='w-28' />
      </Link>

      <ul className='hidden sm:flex flex-1 items-center justify-center gap-8 text-sm'>
        <NavLink to='/' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>Home</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to='/myWorks' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>My Works</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to='/tattooIdeas' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>Tattoo Ideas</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to='/appointment' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>Appointment</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>

        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>Contact</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1'>
          {({ isActive }) => (
            <>
              <p className={`${isActive ? 'text-yellow-400' : 'text-white'} transition-colors`}>About</p>
              <hr
                className={`border-none h-[1.5px] bg-yellow-400 transition-all ${
                  isActive ? 'w-2/4' : 'w-0'
                }`}
              />
            </>
          )}
        </NavLink>
      </ul>

      <div className='w-auto flex flex-shrink-0 items-center justify-end gap-2 sm:gap-3'>
        
        <div ref={searchRef} className='flex items-center justify-end'>
          {searchOpen ? (
            <input
              type='text'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  navigate('/myWorks')
                }
              }}
              placeholder='Search tattoos...'
              className='w-36 sm:w-55 h-9 px-3 text-sm text-yellow-100 placeholder:text-white bg-black/90 border border-white rounded-4xl outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/40 transition-all'
            />
          ) : (
            <img
              onClick={() => setSearchOpen(true)}
              src={assets.search_icon}
              className='w-6 cursor-pointer'
              alt="search"
            />
          )}
        </div>

        <Link
          to='/login'
          className='hidden sm:inline-flex items-center justify-center px-4 py-2 border border-yellow-500 text-yellow-500 text-sm font-semibold rounded-full uppercase tracking-[0.12em] hover:bg-yellow-500 hover:text-black transition-all duration-300'
        >
          Sign In
        </Link>

        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className='w-5 cursor-pointer sm:hidden'
          alt="menu"
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 overflow-hidden bg-black text-white transition-all duration-300 z-50 ${
          visible ? 'w-full' : 'w-0'
        }`}
      >
        <div className='flex flex-col'>
          <div
            onClick={() => setVisible(false)}
            className='flex items-center gap-4 p-4 cursor-pointer border-b border-gray-800'
          >
            <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="back" />
            <p>Back</p>
          </div>

          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/'>
            HOME
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/myWorks'>
            MY WORKS
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/tattooIdeas'>
            TATTOO IDEAS
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/appointment'>
            APPOINTMENT
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/contact'>
            CONTACT
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b border-gray-800' to='/about'>
            About
          </NavLink>

          <Link
            onClick={() => setVisible(false)}
            to='/login'
            className='mx-6 mt-6 inline-flex items-center justify-center px-5 py-3 border border-yellow-500 text-yellow-500 font-semibold rounded-full uppercase tracking-[0.12em] hover:bg-yellow-500 hover:text-black transition-all duration-300'
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NavBar