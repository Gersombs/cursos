import React from 'react'

const Testimonials = () => {
  const testimonials = [
{
    id: 1,
    name: "Usuario Demo",
    role: "Rol de Ejemplo",
    content:
      "Este es un testimonio de muestra utilizado únicamente para demostrar el diseño y la experiencia de usuario en el portafolio.",
    avatar: "https://placehold.co/100x100",
    rating: 5
  },
  {
    id: 2,
    name: "Usuario Demo",
    role: "Rol de Ejemplo",
    content:
      "Contenido ficticio para representar opiniones de usuarios dentro de una interfaz de ejemplo.",
    avatar: "https://placehold.co/100x100",
    rating: 4
  },
  {
    id: 3,
    name: "Usuario Demo",
    role: "Rol de Ejemplo",
    content:
      "Testimonio simulado. No corresponde a una persona real ni a una experiencia real.",
    avatar: "https://placehold.co/100x100",
    rating: 5
  }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Lo que dicen nuestros <span className="text-green-600">estudiantes</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Más de 50,000 estudiantes han transformado sus carreras con nosotros
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <img 
                  className="h-12 w-12 rounded-full object-cover mr-4" 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
              <div className="flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
                {[...Array(5 - testimonial.rating)].map((_, i) => (
                  <i key={i + testimonial.rating} className="fas fa-star text-gray-300"></i>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};



export default Testimonials