import React from 'react'
import { Link } from 'react-router-dom';
const CallToAction = () => {
    return (
      <div className="bg-green-700">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="block">¿Listo para empezar tu carrera?</span>
              <span className="block text-green-200">Vamos a la acción</span>
            </h2>
            <p className="mt-4 text-lg text-green-100">
              Únete a un mundo de oportunidades con cursos diseñados para llevarte al siguiente nivel.
            </p>
          </div>
          <div className="mt-8 lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-green-600 bg-white hover:bg-green-50 transition-colors"
              >
                Comenzar ahora
                <i className="fas fa-arrow-right ml-3"></i>
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <a
                href="#"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 bg-opacity-60 hover:bg-opacity-70 transition-colors"
              >
                Ver planes
                <i className="fas fa-tag ml-3"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };
 

export default CallToAction