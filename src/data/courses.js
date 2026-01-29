// src/data/courses.js
export const coursesData = [
  {
    id: 1,
    title: 'Curso de Ejemplo A',
    image: 'https://placehold.co/600x400',
    description: 'Descripción de muestra para un curso ficticio. Este contenido es solo demostrativo.',
    rating: 0,
    reviews: 0,
    category: 'Categoría',
    price: 0,
    originalPrice: 0,
    duration: '00 horas',
    featured: true,
    instructor: 'Instructor Demo',
    instructorAvatar: 'https://placehold.co/100x100',
    modules: [
      {
        title: 'Módulo de Introducción',
        free: true,
        lessons: [
          {
            title: 'Lección de muestra 1',
            videoUrl: '',
            videoTitle: 'Video de ejemplo'
          },
          {
            title: 'Lección de muestra 2',
            videoUrl: '',
            videoTitle: 'Video de ejemplo'
          }
        ]
      },
      {
        title: 'Módulo Intermedio',
        free: false,
        lessons: [
          {
            title: 'Lección avanzada 1',
            videoUrl: '',
            videoTitle: 'Video de ejemplo'
          }
        ]
      }
    ],
    whatYouLearn: [
      'Concepto de ejemplo',
      'Otro concepto de ejemplo',
      'Buenas prácticas',
      'Flujo general'
    ],
    includes: [
      { icon: 'fa-video', text: 'Contenido multimedia' },
      { icon: 'fa-file-alt', text: 'Documentación' },
      { icon: 'fa-download', text: 'Recursos descargables' },
      { icon: 'fa-infinity', text: 'Acceso ilimitado' }
    ]
  },

  {
    id: 2,
    title: 'Curso de Ejemplo B',
    image: 'https://placehold.co/600x400',
    description: 'Curso ficticio usado únicamente para mostrar diseño y estructura.',
    rating: 0,
    reviews: 0,
    category: 'Categoría',
    price: 0,
    originalPrice: 0,
    duration: '00 horas',
    featured: true,
    instructor: 'Instructor Demo',
    instructorAvatar: 'https://placehold.co/100x100',
    modules: [
      {
        title: 'Módulo Base',
        free: true,
        lessons: [
          {
            title: 'Introducción',
            videoUrl: '',
            videoTitle: 'Video de ejemplo'
          }
        ]
      }
    ],
    whatYouLearn: [
      'Estructura general',
      'Uso de componentes',
      'Diseño UI',
      'Experiencia de usuario'
    ],
    includes: [
      { icon: 'fa-video', text: 'Clases grabadas' },
      { icon: 'fa-file-alt', text: 'Material de apoyo' }
    ]
  },

  {
    id: 3,
    title: 'Curso de Ejemplo C',
    image: 'https://placehold.co/600x400',
    description: 'Contenido simulado para portafolio personal.',
    rating: 0,
    reviews: 0,
    category: 'Categoría',
    price: 0,
    originalPrice: 0,
    duration: '00 horas',
    featured: false,
    instructor: 'Instructor Demo',
    instructorAvatar: 'https://placehold.co/100x100',
    modules: [],
    whatYouLearn: [
      'Diseño visual',
      'Jerarquía de información',
      'Componentización'
    ],
    includes: [
      { icon: 'fa-video', text: 'Contenido de ejemplo' }
    ]
  },
  
  {
    id: 4,
    title: 'Curso de Ejemplo D',
    image: 'https://placehold.co/600x400',
    description: 'Contenido simulado para portafolio personal.',
    rating: 0,
    reviews: 0,
    category: 'Categoría',
    price: 0,
    originalPrice: 0,
    duration: '00 horas',
    featured: true,
    instructor: 'Instructor Demo',
    instructorAvatar: 'https://placehold.co/100x100',
    modules: [],
    whatYouLearn: [
      'Diseño visual',
      'Jerarquía de información',
      'Componentización'
    ],
    includes: [
      { icon: 'fa-video', text: 'Contenido de ejemplo' }
    ]
  }
];
