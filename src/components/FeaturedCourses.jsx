// src/components/FeaturedCourses.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/courses';

const FeaturedCourses = () => {
  const navigate = useNavigate();
  
  const featuredCourses = coursesData.filter(course => course.featured);

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <i key={`full-${i}`} className="fas fa-star text-yellow-400 text-lg"></i>
        ))}
        
        {hasHalfStar && (
          <i className="fas fa-star-half-alt text-yellow-400 text-lg"></i>
        )}
        
        {[...Array(emptyStars)].map((_, i) => (
          <i key={`empty-${i}`} className="far fa-star text-gray-300 text-lg"></i>
        ))}
      </div>
    );
  };

  const handleViewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Nuestros <span className="text-green-600">Cursos Destacados</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Aprende de los mejores con nuestros cursos más populares
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {/* Imagen del curso */}
              <div className="relative pb-48 overflow-hidden">
                <img 
                  className="absolute inset-0 h-full w-full object-cover" 
                  src={course.image} 
                  alt={course.title}
                />
                {/* Badge destacado */}
                {course.featured && (
                  <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                    Destacado
                  </div>
                )}
              </div>
              
              {/* Contenido del curso */}
              <div className="p-6">
                {/* Categoría */}
                <span className="inline-block px-2 py-1 text-xs font-semibold text-green-600 bg-green-100 rounded-full mb-2">
                  {course.category}
                </span>
                
                {/* Título */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {course.title}
                </h3>
                
                {/* Rating y reviews */}
                <div className="flex items-center mb-3">
                  <StarRating rating={course.rating} />
                  <span className="ml-2 text-sm text-gray-600">
                    {course.rating} ({course.reviews.toLocaleString()})
                  </span>
                </div>
                
                {/* Duración */}
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <i className="far fa-clock text-gray-400 mr-1"></i>
                  {course.duration} de contenido
                </div>
                
                {/* Precio */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${course.price}</span>
                    {course.originalPrice && (
                      <span className="ml-2 text-sm text-gray-500 line-through">${course.originalPrice}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => handleViewCourse(course.id)}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 cursor-pointer" 
                  >
                    Ver curso
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA al final */}
        <div className="mt-12 text-center">
  <Link
    to="/courses" 
    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-300"
  >
    Ver todos los cursos
    <i className="fas fa-arrow-right ml-2"></i>
  </Link>
</div>
      </div>
    </div>
  );
};

export default FeaturedCourses;