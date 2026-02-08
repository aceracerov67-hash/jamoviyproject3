
import React, { useState } from 'react'
import Logo from './Images/Logo.svg'
import { HiMenu, HiX } from 'react-icons/hi'
import { Link } from 'react-router-dom'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-17">
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-8 w-auto" />
          </div>


          <nav className="hidden md:flex">
            <ul className="flex items-center gap-8 text-white font-medium">
              <li><Link to="/" className="hover:text-blue-600 transition">Product</Link></li>
              <li><Link to="/blog" className="hover:text-blue-600 transition">Blog</Link></li>
              <li><Link to="/template" className="hover:text-blue-600 transition">Support</Link></li>
              <li><Link to="/login" className="hover:text-blue-600 transition">Log In</Link></li>
              <li>
                <Link to="/access" className="bg-[#5468E7]/80 text-white px-5 py-2 rounded-lg hover:bg-[#5468E7] transition">
                  Access
                </Link>
              </li>
            </ul>
          </nav>


          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-700 focus:outline-none">
              {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>


      {menuOpen && (
        <nav className="md:hidden bg-white/90 backdrop-blur-md border-t border-gray-200">
          <ul className="flex flex-col gap-4 p-6 text-gray-700 font-medium">
            <li><Link to="/" className="hover:text-blue-600 transition">Product</Link></li>
            <li><Link to="/blog" className="hover:text-blue-600 transition">Blog</Link></li>
            <li><Link to="/template" className="hover:text-blue-600 transition">Support</Link></li>
            <li><Link to="/login" className="hover:text-blue-600 transition">Log In</Link></li>
            <li>
              <Link to="/access" className="bg-[#5468E7]/80 text-white px-5 py-2 rounded-lg hover:bg-[#5468E7] transition block text-center">
                Access
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
