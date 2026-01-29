import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-500 ${
      scrolled 
        ? 'bg-white shadow-lg text-gray-700'  // Al hacer scroll: fondo blanco
        : 'bg-black/90 text-white'  // Inicialmente: fondo oscuro semi-transparente
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Lado izquierdo */}




          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <span className={`text-2xl font-bold ${
                scrolled ? 'text-green-600' : 'text-white'
              }`}>Gersom</span>
              <span className={scrolled ? 'text-green-400' : 'text-green-300'}>bs</span>
            </Link>
          </div>




          {/* Menú para desktop - Lado derecho */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/courses" 
              className={`${
                scrolled 
                  ? 'text-gray-700 hover:text-green-600' 
                  : 'text-white/90 hover:text-white'
              } px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 flex items-center`}
            >
              <i className="fas fa-search mr-2"></i>
              <span>Cursos</span>
            </Link>
            <Link
              to="#" 
              className={`${
                scrolled 
                  ? 'text-gray-700 hover:text-green-600' 
                  : 'text-white/90 hover:text-white'
              } px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 flex items-center`}
            >
              <i className="fas fa-user mr-2"></i>
              <span>Ingresar</span>
            </Link>
          </div>



          {/* Botón móvil */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className={`inline-flex items-center justify-center p-2 rounded-md ${
                scrolled 
                  ? 'text-gray-700 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              } focus:outline-none transition-colors duration-300`}
              aria-label="Menú"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>



        </div>



      </div>










      {/* Menú móvil */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} ${
        scrolled ? 'bg-white' : 'bg-black/90'
      } shadow-md`}>

        <div className="px-2 pt-2 pb-4 space-y-2">
          <Link
            to="/courses"
            className={`${
              scrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            } block px-3 py-3 rounded-md text-base font-medium transition-colors duration-300 flex items-center`}
            onClick={() => setIsOpen(false)}
          >
            <i className="fas fa-search mr-3 w-5 text-center"></i>
            <span>Cursos</span>
          </Link>
          <Link
            to="#"
            className={`${
              scrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            } block px-3 py-3 rounded-md text-base font-medium transition-colors duration-300 flex items-center`}
            onClick={() => setIsOpen(false)}
          >
            <i className="fas fa-user mr-3 w-5 text-center"></i>
            <span>Ingresar</span>
          </Link>
        </div>



        
      </div>
    </nav>
  );
};

export default Navbar;