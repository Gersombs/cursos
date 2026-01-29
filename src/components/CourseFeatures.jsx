import React from 'react';

const CourseFeatures = () => {
  const features = [
    {
      name: 'Aprendizaje práctico',
      description: 'Proyectos reales que puedes añadir a tu portafolio desde el primer día.',
      icon: 'fa-code',
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },

    {
      name: 'Acceso de por vida',
      description: 'Material disponible para siempre después de la compra.',
      icon: 'fa-infinity',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      name: 'Comunidad activa',
      description: 'Acceso a grupos de estudio y networking profesional.',
      icon: 'fa-users',
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            <span className="block">Beneficios exclusivos</span>
            <span className="block text-green-600">de nuestros cursos</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Diseñados para acelerar tu aprendizaje y maximizar tus resultados
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div 
                key={feature.name} 
                className="relative group"
              >
                <div className={`absolute -inset-1 ${feature.color} bg-opacity-30 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200`}></div>
                <div className="relative h-full bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition duration-300">
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg ${feature.color} ${feature.iconColor} text-xl`}>
                      <i className={`fas ${feature.icon}`}></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-bold text-gray-900">
                        {feature.name}
                      </h3>
                      <p className="mt-2 text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${feature.color} ${feature.iconColor}`}>
                      Beneficio {index + 1}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseFeatures;