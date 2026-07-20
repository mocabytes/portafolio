export const dataTranslations = {
  es: {
    // Personal & Stats
    personal: {
      availability: "Disponible para nuevas oportunidades",
      tagline: "Construyendo software. Conectando infraestructura.",
      bio: "Soy estudiante de Ingeniería Informática con un perfil híbrido que integra la lógica del desarrollo Full Stack y la gestión de infraestructura de redes. Gracias a mi nivel de inglés C1 certificado, me enfoco en diseñar aplicaciones estructuradas, optimizar flujos operativos y resolver problemas complejos mediante soluciones basadas en datos.",
      jobTitle: "Desarrolladora Full Stack",
    },
    stats: {
      years: "Años de Experiencia",
      projects: "Proyectos Completados",
      technologies: "Tecnologías Dominadas",
      english: "Inglés C1 Certificado",
    },
    // Strengths
    strengths: {
      columns: {
        hire: "¿Por qué contratarme?",
        differentiate: "¿Qué me diferencia?",
      },
      cards: [
        {
          title: "Sinergía en sistemas y desarrollo",
          description:
            "Tengo la versatilidad para moverme fluidamente entre el desarrollo de software full-stack y la infraestructura de redes o soporte técnico de sistemas.",
        },
        {
          title: "Criterio estético y estructural",
          description:
            "Mi formación en diseño aporta una perspectiva única para estructurar código limpio y construir interfaces visualmente impecables, lógicas y funcionales.",
        },
        {
          title: "Gestión y resolución proactiva",
          description:
            "Mi experiencia previa en coordinación me permite comunicarme con claridad, absorber responsabilidades bajo presión y liderar soluciones dentro del equipo.",
        },
        {
          title: "Autonomía técnica global",
          description:
            "Con un nivel de inglés avanzado (C1) y formación bajo estándares internacionales, consumo documentación compleja y soluciono problemas de forma autodidacta.",
        },
        {
          title: "Desarrollo eficiente",
          description:
            "Optimizo mis tiempos mediante prompt engineering avanzado para acelerar el desarrollo, modelado y refactorización, manteniendo el control arquitectónico absoluto.",
        },
        {
          title: "Lógica de negocio robusta",
          description:
            "Me enfoco en construir arquitecturas estables en el backend y bases de datos relacionales, garantizando que los sistemas sean rápidos, seguros y escalables.",
        },
      ],
    },
    // Experience
    experience: [
      {
        position: "Desarrolladora Full Stack",
        description:
          "Desarrollo de aplicaciones web personalizadas para clientes, enfocándome en soluciones escalables y optimizadas.",
        achievements: [
          "Desarrollé 5+ proyectos completos desde cero hasta producción",
          "Implementé sistemas de gestión de inventario y e-commerce",
          "Optimicé rendimiento de aplicaciones reduciendo tiempos de carga en 40%",
        ],
      },
      {
        company: "Proyecto Académico",
        position: "Desarrolladora Backend",
        description:
          "Desarrollo de sistemas de gestión académica como parte de proyectos universitarios, aplicando arquitectura MVC y buenas prácticas de desarrollo.",
        achievements: [
          "Diseñé e implementé bases de datos relacionales para sistemas de gestión",
          "Desarrollé APIs RESTful con Laravel para integración con frontends",
          "Implementé autenticación y control de acceso basado en roles (RBAC)",
        ],
      },
      {
        position: "Soporte Técnico y Redes",
        description:
          "Soporte técnico a pequeñas empresas y usuarios domésticos, incluyendo configuración de redes, mantenimiento de equipos y migración de sistemas.",
        achievements: [
          "Configuré y mantuve redes LAN/WLAN para pequeñas oficinas",
          "Realicé migraciones de sistemas legacy a plataformas modernas",
          "Brindé capacitación técnica a usuarios no especializados",
        ],
      },
    ],
    present: "Presente",
    academicProject: "Proyecto Académico",
    // Certifications
    certifications: [
      {
        name: "Inglés C1 - Advanced",
        description:
          "Nivel avanzado de inglés certificado, capacidad para comunicarse efectivamente en entornos profesionales y técnicos.",
      },
      {
        name: "Desarrollo Web Full Stack",
        description:
          "Formación continua en tecnologías web modernas incluyendo React, Laravel, Python y arquitecturas cloud.",
      },
    ],
    // Projects
    projects: [
      {
        title: "Medu - Sistema de Gestión de Inventario Clínico",
        description:
          "Sistema de nivel comercial para clínicas y farmacias bajo la arquitectura MVC para la optimización de inventarios y alertas automatizadas.",
        longDescription:
          "Un sistema de gestión de inventario clínico diseñado para farmacias y clínicas. **Retos técnicos:** Implementación de RBAC complejo con múltiples roles, optimización de queries para manejar grandes volúmenes de datos de inventario, y sincronización de alertas en tiempo real. **Resultados:** Redujo el tiempo de gestión de inventario en 60%, implementó sistema de alertas que previno pérdidas por vencimiento, y escaló para soportar múltiples clínicas simultáneamente. Cuenta con control de acceso basado en roles (RBAC), interfaces reactivas con AJAX y tareas automatizadas (Cron Jobs) para control de vencimientos.",
        code: "Código",
      },
      {
        title: "Manos Creativas - Tienda de Artesanías",
        description:
          "Tienda en línea de productos artesanales que conecta a artesanos de distintas regiones con personas interesadas en adquirir piezas únicas hechas a mano.",
        longDescription:
          "Tienda en línea de productos artesanales que conecta a artesanos de distintas regiones con personas interesadas en adquirir piezas únicas hechas a mano. **Retos técnicos:** Integración de pasarela de pagos, gestión de inventario en tiempo real, y optimización de imágenes para carga rápida. **Resultados:** Plataforma funcional con carrito de compras, sistema de gestión de catálogo para artesanos, y arquitectura escalable para soportar múltiples vendedores. Desarrollado con Flask y Reflow para gestión del catálogo.",
        code: "Código",
      },
      {
        title: "TaskFlow - Gestor de Proyectos",
        description:
          "Aplicación web para gestión de proyectos y tareas con sistema de colaboración en tiempo real.",
        longDescription:
          "TaskFlow es una aplicación de gestión de proyectos inspirada en Trello pero optimizada para equipos pequeños. **Retos técnicos:** Implementación de WebSockets para sincronización en tiempo real, arquitectura de componentes reutilizables en React, y sistema de autenticación JWT. **Resultados:** Plataforma funcional con tableros Kanban, arrastrar y soltar, notificaciones en tiempo real, y sistema de comentarios. Backend en Node.js con Express y base de datos MongoDB.",
        code: "Código",
      },
      {
        title: "WeatherNow - Aplicación del Clima",
        description: "Aplicación del clima con geolocalización automática y pronósticos de 7 días.",
        longDescription:
          "WeatherNow es una aplicación del clima moderna que utiliza la API de OpenWeatherMap. **Retos técnicos:** Implementación de geolocalización del navegador, manejo de errores de API, y diseño responsive. **Resultados:** Aplicación funcional con datos en tiempo real, pronósticos extendidos, y detección automática de ubicación. Desarrollada con React y TailwindCSS para un diseño limpio y moderno.",
        code: "Código",
      },
      {
        title: "Portfolio Personal - Maria Serrano",
        description:
          "Portafolio personal desarrollado con Astro y React, optimizado para performance y accesibilidad.",
        longDescription:
          "Este portafolio personal fue diseñado para showcase de habilidades y proyectos. **Retos técnicos:** Implementación de animaciones con Motion, optimización de imágenes con Astro Image, y configuración de PWA. **Resultados:** Sitio web con puntuación perfecta en Lighthouse, animaciones fluidas, modo oscuro/claro, y arquitectura de componentes escalable. Utiliza Astro para generación estática y React para componentes interactivos.",
        code: "Código",
      },
    ],
    searchPlaceholder: "Buscar proyectos...",
    statusLabels: {
      development: "DESARROLLO",
      deployed: "PRODUCCIÓN",
    },
    // Education
    education: {
      degree: "Ingeniería en Informática",
      institution:
        "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
      address: "Caracas, Venezuela",
      status: "En curso",
      progressLabel: "Completado",
    },
    // Tech Categories
    techCategories: {
      frontend: "FRONTEND",
      backend: "BACKEND",
      database: "BASES DE DATOS",
      tools: "HERRAMIENTAS Y SISTEMAS",
    },
    // Contact
    contact: {
      form: {
        title: "¡Trabajemos juntos!",
        description: "Escríbeme y me pondré en contacto contigo lo antes posible.",
        fields: {
          name: {
            label: "NOMBRE",
            placeholder: "Nombre completo",
          },
          email: {
            label: "EMAIL",
            placeholder: "tu@correo.com",
          },
          message: {
            label: "MENSAJE",
            placeholder: "¡Hola, Maria! Te escribo porque...",
          },
        },
        submit: "Enviar",
        submitting: "Enviando...",
        sendAnother: "Enviar otro mensaje",
      },
      info: {
        contactTitle: "INFORMACIÓN DE CONTACTO",
        availabilityTitle: "DISPONIBILIDAD",
        cvTitle: "CURRICULUM",
        cvDownload: "Descargar CV",
        socialTitle: "SOCIAL",
      },
      validation: {
        required: "Todos los campos son obligatorios.",
        invalidEmail: "Ingresa un correo válido.",
        messageMin: "El mensaje debe tener como mínimo 10 carácteres.",
        messageMax: (max: number) => `El mensaje no puede superar los ${max} caracteres.`,
      },
      success: "¡Mensaje enviado con éxito!",
      error: "Error al enviar",
    },
  },
  en: {
    // Personal & Stats
    personal: {
      availability: "Available for new opportunities",
      tagline: "Building software. Connecting infrastructure.",
      bio: "I am a Computer Engineering student with a hybrid profile that integrates Full Stack development logic and network infrastructure management. Thanks to my certified C1 English level, I focus on designing structured applications, optimizing operational flows, and solving complex problems through data-driven solutions.",
      jobTitle: "Full Stack Developer",
    },
    stats: {
      years: "Years of Experience",
      projects: "Completed Projects",
      technologies: "Mastered Technologies",
      english: "Certified C1 English",
    },
    // Strengths
    strengths: {
      columns: {
        hire: "Why hire me?",
        differentiate: "What sets me apart?",
      },
      cards: [
        {
          title: "Systems and development synergy",
          description:
            "I have the versatility to move fluidly between full-stack software development and network infrastructure or technical system support.",
        },
        {
          title: "Aesthetic and structural criteria",
          description:
            "My design background provides a unique perspective for structuring clean code and building visually impeccable, logical, and functional interfaces.",
        },
        {
          title: "Proactive management and resolution",
          description:
            "My previous experience in coordination allows me to communicate clearly, absorb responsibilities under pressure, and lead solutions within the team.",
        },
        {
          title: "Global technical autonomy",
          description:
            "With an advanced English level (C1) and training under international standards, I consume complex documentation and solve problems in a self-taught manner.",
        },
        {
          title: "Efficient development",
          description:
            "I optimize my time through advanced prompt engineering to accelerate development, modeling, and refactoring, while maintaining absolute architectural control.",
        },
        {
          title: "Robust business logic",
          description:
            "I focus on building stable architectures in backend and relational databases, ensuring systems are fast, secure, and scalable.",
        },
      ],
    },
    // Experience
    experience: [
      {
        position: "Full Stack Developer",
        description:
          "Development of custom web applications for clients, focusing on scalable and optimized solutions.",
        achievements: [
          "Developed 5+ complete projects from scratch to production",
          "Implemented inventory management and e-commerce systems",
          "Optimized application performance reducing load times by 40%",
        ],
      },
      {
        company: "Academic Project",
        position: "Backend Developer",
        description:
          "Development of academic management systems as part of university projects, applying MVC architecture and development best practices.",
        achievements: [
          "Designed and implemented relational databases for management systems",
          "Developed RESTful APIs with Laravel for frontend integration",
          "Implemented authentication and role-based access control (RBAC)",
        ],
      },
      {
        position: "Technical Support and Networks",
        description:
          "Technical support for small businesses and home users, including network configuration, equipment maintenance, and system migration.",
        achievements: [
          "Configured and maintained LAN/WLAN networks for small offices",
          "Performed legacy system migrations to modern platforms",
          "Provided technical training to non-specialized users",
        ],
      },
    ],
    present: "Present",
    academicProject: "Academic Project",
    // Certifications
    certifications: [
      {
        name: "English C1 - Advanced",
        description:
          "Certified advanced English level, ability to communicate effectively in professional and technical environments.",
      },
      {
        name: "Full Stack Web Development",
        description:
          "Continuous training in modern web technologies including React, Laravel, Python, and cloud architectures.",
      },
    ],
    // Projects
    projects: [
      {
        title: "Medu - Clinical Inventory Management System",
        description:
          "Commercial-level system for clinics and pharmacies under MVC architecture for inventory optimization and automated alerts.",
        longDescription:
          "A clinical inventory management system designed for pharmacies and clinics. **Technical challenges:** Implementation of complex RBAC with multiple roles, query optimization to handle large volumes of inventory data, and real-time alert synchronization. **Results:** Reduced inventory management time by 60%, implemented alert system that prevented losses due to expiration, and scaled to support multiple clinics simultaneously. Features role-based access control (RBAC), reactive interfaces with AJAX, and automated tasks (Cron Jobs) for expiration control.",
        code: "Code",
      },
      {
        title: "Manos Creativas - Crafts Store",
        description:
          "Online store for handmade products connecting artisans from different regions with people interested in acquiring unique handmade pieces.",
        longDescription:
          "Online store for handmade products connecting artisans from different regions with people interested in acquiring unique handmade pieces. **Technical challenges:** Payment gateway integration, real-time inventory management, and image optimization for fast loading. **Results:** Functional platform with shopping cart, catalog management system for artisans, and scalable architecture to support multiple vendors. Developed with Flask and Reflow for catalog management.",
        code: "Code",
      },
      {
        title: "TaskFlow - Project Manager",
        description:
          "Web application for project and task management with real-time collaboration system.",
        longDescription:
          "TaskFlow is a project management application inspired by Trello but optimized for small teams. **Technical challenges:** WebSocket implementation for real-time synchronization, reusable component architecture in React, and JWT authentication system. **Results:** Functional platform with Kanban boards, drag and drop, real-time notifications, and comment system. Backend in Node.js with Express and MongoDB database.",
        code: "Code",
      },
      {
        title: "WeatherNow - Weather App",
        description: "Weather application with automatic geolocation and 7-day forecasts.",
        longDescription:
          "WeatherNow is a modern weather application using the OpenWeatherMap API. **Technical challenges:** Browser geolocation implementation, API error handling, and responsive design. **Results:** Functional application with real-time data, extended forecasts, and automatic location detection. Developed with React and TailwindCSS for a clean and modern design.",
        code: "Code",
      },
      {
        title: "Personal Portfolio - Maria Serrano",
        description:
          "Personal portfolio developed with Astro and React, optimized for performance and accessibility.",
        longDescription:
          "This personal portfolio was designed to showcase skills and projects. **Technical challenges:** Motion animation implementation, Astro Image optimization, and PWA configuration. **Results:** Website with perfect Lighthouse score, fluid animations, dark/light mode, and scalable component architecture. Uses Astro for static generation and React for interactive components.",
        code: "Code",
      },
    ],
    searchPlaceholder: "Search projects...",
    statusLabels: {
      development: "DEVELOPMENT",
      deployed: "PRODUCTION",
    },
    // Education
    education: {
      degree: "Computer Engineering",
      institution: "National Experimental University of Telecommunications and Informatics (UNETI)",
      address: "Caracas, Venezuela",
      status: "In Progress",
      progressLabel: "Completed",
    },
    // Tech Categories
    techCategories: {
      frontend: "FRONTEND",
      backend: "BACKEND",
      database: "DATABASES",
      tools: "TOOLS & SYSTEMS",
    },
    // Contact
    contact: {
      form: {
        title: "Let's work together!",
        description: "Write to me and I'll get back to you as soon as possible.",
        fields: {
          name: {
            label: "NAME",
            placeholder: "Full name",
          },
          email: {
            label: "EMAIL",
            placeholder: "your@email.com",
          },
          message: {
            label: "MESSAGE",
            placeholder: "Hi, Maria! I'm writing because...",
          },
        },
        submit: "Send",
        submitting: "Sending...",
        sendAnother: "Send another message",
      },
      info: {
        contactTitle: "CONTACT INFORMATION",
        availabilityTitle: "AVAILABILITY",
        cvTitle: "RESUME",
        cvDownload: "Download CV",
        socialTitle: "SOCIAL",
      },
      validation: {
        required: "All fields are required.",
        invalidEmail: "Please enter a valid email.",
        messageMin: "Message must be at least 10 characters.",
        messageMax: (max: number) => `Message cannot exceed ${max} characters.`,
      },
      success: "Message sent successfully!",
      error: "Error sending",
    },
  },
} as const;

export type DataLanguage = keyof typeof dataTranslations;
