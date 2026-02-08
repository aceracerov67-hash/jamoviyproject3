import React from 'react'
import Logo from './Images/Logo.svg'
const Footer = () => {
  return (
    <footer className="bg-[#232340] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

          {/* Logo + description */}
          <div className="md:col-span-1">
            <img src={Logo} alt="Logo" className="h-8 w-auto mb-4" />
            <p className="text-sm leading-6">
              Collaboration platform <br />
              for modern team
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Product</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-white font-semibold mb-4">Features</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Screen Sharing</a></li>
              <li><a href="#" className="hover:text-white">iOS & Android Apps</a></li>
              <li><a href="#" className="hover:text-white">File Sharing</a></li>
              <li><a href="#" className="hover:text-white">User Management</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li>info@teamapp.com</li>
              <li>1-800-200-300</li>
              <li>
                1010 Sunset Blvd. <br />
                Palo Alto, California
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay up to date</h3>
            <p className="text-sm mb-4">
              Subscribe to our newsletter
            </p>

            <div className="flex items-center bg-white/10 rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Email"
                className="bg-transparent px-4 py-2 text-sm text-white outline-none w-full placeholder:text-gray-400"
              />
              <button className="px-4 text-white hover:text-blue-400 transition">
                →
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-6 text-sm text-gray-400">
          © Copyright Team Inc.
        </div>
      </div>
    </footer>
  )
}

export default Footer
