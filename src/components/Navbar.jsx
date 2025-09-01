"use client"
import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            <Link href="/">Altea Group</Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-600">Accueil</Link>
            <Link href="/services" className="hover:text-blue-600">Services</Link>
            <Link href="/about" className="hover:text-blue-600">À propos</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>

          {/* Language Switcher */}
          <button className="hidden md:block px-3 py-1 border rounded-md text-sm hover:bg-blue-600 hover:text-white transition">
            FR / EN
          </button>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="focus:outline-none">
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col space-y-2 p-4">
            <Link href="/" className="hover:text-blue-600">Accueil</Link>
            <Link href="/services" className="hover:text-blue-600">Services</Link>
            <Link href="/about" className="hover:text-blue-600">À propos</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            <button className="px-3 py-1 border rounded-md text-sm hover:bg-blue-600 hover:text-white transition">
              FR / EN
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
