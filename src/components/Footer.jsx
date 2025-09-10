import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-8 px-4 md:px-16 lg:px-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">E-Shop</h3>
                    <p className="text-gray-400">
                        Your one stop shop for millions of products. Bringing you quality at affordable prices.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="/" className="hover:text-red-600 transition">Home</a></li>
                        <li><a href="/shop" className="hover:text-red-600 transition">Shop</a></li>
                        <li><a href="/about" className="hover:text-red-600 transition">About Us</a></li>
                        <li><a href="/contact" className="hover:text-red-600 transition">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                    <div className="flex space-x-4 text-gray-400">
                        <a href="https://facebook.com" aria-label="Facebook" className="hover:text-red-600 transition"><FaFacebookF size={20} /></a>
                        <a href="https://twitter.com" aria-label="Twitter" className="hover:text-red-600 transition"><FaTwitter size={20} /></a>
                        <a href="https://instagram.com" aria-label="Instagram" className="hover:text-red-600 transition"><FaInstagram size={20} /></a>
                        <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-red-600 transition"><FaLinkedinIn size={20} /></a>
                    </div>
                </div>
            </div>

            <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} E-Shop. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer