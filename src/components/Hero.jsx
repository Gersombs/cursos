import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {

  const navitage = useNavigate()

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Fondo de programación con overlay oscuro */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Persona aprendiendo programación"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-80"></div>
      </div>
      
      {/* Contenido centrado */}
      <div className="z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">

        {/* Título principal */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Aprende <span className="text-green-400">Código</span> con <br className="hidden sm:block"/> <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-purple-500">Gersom</span>
        </h1>
        
        {/* Subtítulo */}
        <p className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Clases personalizadas <span className="font-semibold text-green-500">Aprende de cero</span> e impulsa tu carrera en tecnología.
        </p>
        
        {/* Botones CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={() => navitage("/courses")} className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg transform cursor-pointer">
            Contacto
          </button>
          <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 border-2 border-white rounded-lg text-lg transition-all duration-300 hover:scale-105 transform cursor-pointer">
            Ingresar
          </button>
        </div>

      </div>
    </div>
  );
};

export default Hero;