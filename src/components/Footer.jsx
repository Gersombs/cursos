import React from 'react'
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Columna 1: Logo y descripción */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <span className="text-2xl font-bold text-green-400">Gersom</span>
                <span className="text-green-300">BS</span>
              </div>
              <p className="text-gray-400 mb-4">
                Transformamos tu carrera en tecnología.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-facebook-f text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-linkedin-in text-xl"></i>
                </a>
              </div>
            </div>
  
            {/* Columna 2: Enlaces rápidos */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-green-400 transition-colors">Inicio</Link></li>
                <li><Link to="/courses" className="text-gray-400 hover:text-green-400 transition-colors">Cursos</Link></li>
 
              </ul>
            </div>
  
            {/* Columna 3: Contacto */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <i className="fas fa-map-marker-alt mt-1 mr-3 text-green-400"></i>
                  <span>Av. Code 123, Tech City</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-envelope mr-3 text-green-400"></i>
                  <span>info@gersombs.com</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-phone-alt mr-3 text-green-400"></i>
                  <span>+1 234 567 890</span>
                </li>
              </ul>
            </div>
          </div>
  
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Gersom BS. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    );
  };

export default Footer