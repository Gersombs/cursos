// src/components/CourseDetail.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { coursesData } from '../data/courses';
import ReactPlayer from 'react-player/youtube';

const CourseDetail = () => {
  const { id } = useParams();
  const course = coursesData.find(c => c.id === parseInt(id)) || coursesData[0];
  const [expandedModules, setExpandedModules] = useState({});
  const [allFree, setAllFree] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentModule, setCurrentModule] = useState(null);
  const [hasWindow, setHasWindow] = useState(false);
  const [userHasPurchased, setUserHasPurchased] = useState(false); // Nuevo estado
  const playerRef = useRef(null);

  // Simulamos si el usuario ha comprado el curso (en una app real esto vendría de tu sistema de autenticación)
  useEffect(() => {
    // Aquí deberías verificar si el usuario ha comprado el curso
    // Por ahora lo simulamos con localStorage
    const purchasedCourses = JSON.parse(localStorage.getItem('purchasedCourses') || '[]');
    setUserHasPurchased(purchasedCourses.includes(course.id));
  }, [course.id]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHasWindow(true);
    }

    const areAllFree = course.modules.every(module => module.free);
    setAllFree(areAllFree);
    
    if (course.modules.length > 0 && course.modules[0].lessons.length > 0) {
      const firstModule = course.modules[0];
      const firstLesson = firstModule.lessons[0];
      setCurrentVideo(firstLesson.videoUrl);
      setCurrentLesson(firstLesson);
      setCurrentModule(firstModule);
    }
  }, [course]);

  const toggleModule = (moduleIndex) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleIndex]: !prev[moduleIndex]
    }));
  };

  const handleLessonClick = (lesson, module) => {
    // Verificar si el módulo es de pago y si el usuario no lo ha comprado
    if (!module.free && !userHasPurchased) {
      // No hacer nada o mostrar mensaje
      return;
    }

    // Forzar detención y nueva reproducción
    if (playerRef.current) {
      playerRef.current.showPreview();
    }
    
    setCurrentVideo(lesson.videoUrl);
    setCurrentLesson(lesson);
    setCurrentModule(module);
    
    // Scroll suave al reproductor
    document.getElementById('video-player-container')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handlePurchase = () => {
    // Simulamos la compra del curso
    const purchasedCourses = JSON.parse(localStorage.getItem('purchasedCourses') || '[]');
    if (!purchasedCourses.includes(course.id)) {
      purchasedCourses.push(course.id);
      localStorage.setItem('purchasedCourses', JSON.stringify(purchasedCourses));
      setUserHasPurchased(true);
      alert('¡Gracias por tu compra! Ahora tienes acceso completo al curso.');
    }
  };

  // Función para verificar si una lección puede ser reproducida
  const canPlayLesson = (lesson, module) => {
    return module.free || userHasPurchased;
  };

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-4">
            <li>
              <div>
                <Link to="/" className="text-gray-400 hover:text-gray-500">
                  <i className="fas fa-home"></i>
                  <span className="sr-only">Inicio</span>
                </Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <i className="fas fa-chevron-right text-gray-400 mx-2"></i>
                <Link to="/courses" className="text-green-500 hover:text-green-600 text-sm font-medium">
                  Cursos
                </Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <i className="fas fa-chevron-right text-gray-400 mx-2"></i>
                <span className="text-gray-500 text-sm font-medium">
                  {course.title}
                </span>
              </div>
            </li>
          </ol>
        </nav>
        
        <div className="lg:flex lg:space-x-8">
          {/* Sección izquierda - Video y contenido */}
          <div className="lg:w-2/3">
            {/* Contenedor del reproductor con ID para scroll */}
            <div 
              id="video-player-container"
              className="mb-8 rounded-lg overflow-hidden shadow-lg bg-black"
            >
              {currentVideo && hasWindow && (currentModule?.free || userHasPurchased) ? (
                <div className="relative" style={{ paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
                  <ReactPlayer
                    ref={playerRef}
                    url={currentVideo}
                    width="100%"
                    height="100%"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                    }}
                    controls={true}
                    playing={true}
                    light={false}
                    onEnded={() => console.log('Video terminado')}
                    config={{
                      youtube: {
                        playerVars: {
                          modestbranding: 1,
                          rel: 0,
                          showinfo: 0
                        }
                      }
                    }}
                  />
                </div>
              ) : (
                <div 
                  className="w-full flex items-center justify-center bg-gray-100"
                  style={{ height: 'calc(56.25vw - 2rem)', maxHeight: '500px' }}
                >
                  <div className="text-center p-8">
                    {currentVideo && !(currentModule?.free || userHasPurchased) ? (
                      <>
                        <i className="fas fa-lock text-4xl text-red-500 mb-2"></i>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Contenido bloqueado</h3>
                        <p className="text-gray-600 mb-4">Este módulo es parte de nuestro contenido premium</p>
                        <button 
                          onClick={handlePurchase}
                          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                        >
                          Desbloquear curso por ${course.price}
                        </button>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-play-circle text-4xl text-gray-400 mb-2"></i>
                        <p className="text-gray-500">Selecciona una lección para reproducir el video</p>
                      </>
                    )}
                  </div>
                </div>
              )}
              
              {/* Información del video */}
              <div className="bg-white p-4 border-t border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  {currentLesson?.videoTitle || 'Selecciona una lección'}
                </h2>
                <div className="flex flex-wrap items-center mt-2 text-sm text-gray-600">
                  <span className="mr-4">
                    <i className="fas fa-book mr-1"></i>
                    Módulo: {currentModule?.title || 'No seleccionado'}
                  </span>
                  <span>
                    <i className="fas fa-play-circle mr-1"></i>
                    Lección: {currentLesson?.title || 'No seleccionada'}
                  </span>
                  {currentModule && !currentModule.free && !userHasPurchased && (
                    <span className="ml-auto bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                      <i className="fas fa-lock mr-1"></i> Premium
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Sección de compra (solo si no es gratis y no ha sido comprado) */}
            {!allFree && !userHasPurchased && (
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-8">
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-900">${course.price}</span>
                  {course.originalPrice && (
                    <span className="ml-2 text-lg text-gray-500 line-through">${course.originalPrice}</span>
                  )}
                  <div className="mt-1 text-green-600 font-medium">
                    <i className="fas fa-percentage mr-1"></i>
                    <span>50% de descuento</span>
                  </div>
                </div>

                <button 
                  onClick={handlePurchase}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg mb-4 transition-colors duration-300 cursor-pointer"
                >
                  Comprar curso completo
                </button>
                
                <div className="text-center text-sm text-gray-600">
                  <p>30 días de garantía de devolución de dinero</p>
                </div>
              </div>
            )}

            {/* Descripción del curso */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Este curso incluye:</h3>
                <ul className="space-y-2">
                  {course.includes.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <i className={`fas ${item.icon} text-green-500 mr-2`}></i>
                      <span className="text-gray-700">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center mb-4">
                <div className="flex mr-4">
                  {[...Array(5)].map((_, i) => (
                    <i 
                      key={i} 
                      className={`fas fa-star ${i < Math.floor(course.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                    ></i>
                  ))}
                </div>
                <span className="text-gray-600">{course.rating} ({course.reviews.toLocaleString()} reseñas)</span>
              </div>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  <i className="fas fa-user-tie text-green-500 mr-2"></i>
                  <span className="text-gray-700">Instructor: {course.instructor}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-clock text-green-500 mr-2"></i>
                  <span className="text-gray-700">Duración: {course.duration}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-layer-group text-green-500 mr-2"></i>
                  <span className="text-gray-700">Nivel: Intermedio</span>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 mb-3">Descripción del curso</h2>
              <p className="text-gray-700 mb-6">{course.description}</p>

              <h2 className="text-xl font-semibold text-gray-900 mb-3">Lo que aprenderás</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {course.whatYouLearn.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sección derecha - Módulos del curso */}
          <div className="lg:w-1/3">
            <div className="sticky top-4 space-y-6">
              {/* Módulos del curso con acordeón */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Contenido del curso</h3>
                  {allFree ? (
                    <span className="inline-block mt-1 bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      <i className="fas fa-unlock-alt mr-1"></i> Curso completo gratuito
                    </span>
                  ) : userHasPurchased ? (
                    <span className="inline-block mt-1 bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      <i className="fas fa-check-circle mr-1"></i> Curso comprado
                    </span>
                  ) : (
                    <span className="inline-block mt-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                      <i className="fas fa-lock mr-1"></i> Contenido premium
                    </span>
                  )}
                </div>
                <div className="divide-y divide-gray-200 max-h-[calc(100vh-200px)] overflow-y-auto">
                  {course.modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="p-4">
                      <button
                        onClick={() => toggleModule(moduleIndex)}
                        className="w-full flex justify-between items-center text-left"
                      >
                        <div>
                          <h4 className="font-medium text-gray-900">
                            Módulo {moduleIndex + 1}: {module.title}
                            {module.free ? (
                              <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded">
                                <i className="fas fa-unlock-alt mr-1"></i> Gratis
                              </span>
                            ) : userHasPurchased ? (
                              <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded">
                                <i className="fas fa-check-circle mr-1"></i> Desbloqueado
                              </span>
                            ) : (
                              <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded">
                                <i className="fas fa-lock mr-1"></i> Premium
                              </span>
                            )}
                          </h4>
                          <span className="text-sm text-gray-500">
                            {module.lessons.length} lecciones
                          </span>
                        </div>
                        <i className={`fas ${expandedModules[moduleIndex] ? 'fa-chevron-up' : 'fa-chevron-down'} text-gray-500`}></i>
                      </button>
                      
                      {expandedModules[moduleIndex] && (
                        <ul className="mt-3 space-y-2 pl-2">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <li 
                              key={lessonIndex} 
                              className={`flex items-center py-2 px-2 rounded transition-colors ${
                                canPlayLesson(lesson, module) 
                                  ? currentLesson?.title === lesson.title 
                                    ? 'bg-blue-50 border border-blue-100 cursor-pointer' 
                                    : 'hover:bg-gray-50 cursor-pointer'
                                  : 'bg-gray-50 opacity-70'
                              }`}
                              onClick={() => canPlayLesson(lesson, module) && handleLessonClick(lesson, module)}
                            >
                              <i className={`far ${
                                canPlayLesson(lesson, module) 
                                  ? currentLesson?.title === lesson.title 
                                    ? 'fa-play-circle text-blue-500' 
                                    : 'fa-play-circle text-gray-400'
                                  : 'fa-lock text-gray-400'
                              } mr-3 text-sm`}></i>
                              <div>
                                <span className={`block ${
                                  canPlayLesson(lesson, module) 
                                    ? currentLesson?.title === lesson.title 
                                      ? 'text-green-600 font-medium' 
                                      : 'text-gray-700'
                                    : 'text-gray-500'
                                }`}>
                                  {lesson.title}
                                </span>
                                <span className="text-xs text-gray-500 block mt-1">
                                  {lesson.videoTitle}
                                </span>
                              </div>
                              {currentLesson?.title === lesson.title && canPlayLesson(lesson, module) && (
                                <i className="fas fa-play ml-auto text-green-500 text-xs"></i>
                              )}
                              {!canPlayLesson(lesson, module) && (
                                <i className="fas fa-lock ml-auto text-gray-400 text-xs"></i>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Información del instructor */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructor</h3>
                <div className="flex items-center mb-4">
                  <img
                    src={course.instructorAvatar}
                    alt={course.instructor}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{course.instructor}</h4>
                    <p className="text-gray-600 text-sm">Instructor Principal</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">
                  Profesional con más de 5 años de experiencia en desarrollo web y formación de nuevos talentos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;