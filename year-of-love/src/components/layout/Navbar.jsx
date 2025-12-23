import React, {useState, useEffect} from 'react'
import {Code, Menu, X} from 'lucide-react'
import {NAV_LINKS, PERSONAL_INFO} from '../../utils/constants'

const Navbar = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);


  return (
    <nav className='fixed top-0 left-0 right-0 z-1000 w-full py-4 px-6'>
      <div className='flex items-center justify-between'>
        {/* Logo */}
        <button 
          className='flex items-center justify-center cursor-pointer text-2xl font-bold w-[40px]' 
          href="./"
          aria-label='home'
        >
          EJ
        </button>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              className={`block cursor-pointer text-base transition-all duration-300 ease-in-out bg-primary hover:bg-white rounded-3xl border border-stone-600 border-b-[3px] py-1 px-4`}
              >
                {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className='md:hidden cursor-pointer'
          aria-label='menu'
          aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
      </div>
    </nav>
  )
}

export default Navbar
