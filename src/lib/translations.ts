export const translations = {
  es: {
    // Navigation
    nav: {
      home: "Inicio",
      about: "Sobre Mi",
      strengths: "Fortalezas",
      experience: "Experiencia",
      certifications: "Certificaciones",
      projects: "Proyectos",
      contact: "Contacto",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      ariaLabel: "Navegación principal",
      menuAriaLabel: "Menú de navegación",
    },
    // Hero
    hero: {
      greeting: "Hola, soy",
      name: "Maria Serrano",
      role: "Desarrolladora Full Stack",
      tagline: "Construyendo software. Conectando infraestructura.",
      cta: "Ver Proyectos",
      downloadCV: "Descargar CV",
      contact: "Contactar",
      scroll: "Scroll",
    },
    // Profile
    profile: {
      title: "Sobre Mi",
      bio: "Soy estudiante de Ingeniería Informática con un perfil híbrido que integra la lógica del desarrollo Full Stack y la gestión de infraestructura de redes. Gracias a mi nivel de inglés C1 certificado, me enfoco en diseñar aplicaciones estructuradas, optimizar flujos operativos y resolver problemas complejos mediante soluciones basadas en datos.",
      availability: "Disponible para nuevas oportunidades",
      location: "Venezuela",
      email: "hola@mariaserrano.tech",
      technologies: "Tecnologías",
      education: "Educación",
    },
    // Stats
    stats: {
      years: "Años de Experiencia",
      projects: "Proyectos Completados",
      technologies: "Tecnologías Dominadas",
      english: "Inglés C1 Certificado",
    },
    // Strengths
    strengths: {
      title: "Fortalezas",
      subtitle: "Lo que hago mejor",
    },
    // Experience
    experience: {
      title: "Experiencia",
      subtitle: "Mi trayectoria profesional",
    },
    // Certifications
    certifications: {
      title: "Certificaciones",
      subtitle: "Mis credenciales",
      viewCredential: "Ver credencial",
    },
    // Projects
    projects: {
      title: "Proyectos",
      subtitle: "Mis trabajos destacados",
      viewProject: "Ver Proyecto",
      technologies: "Tecnologías",
    },
    // Contact
    contact: {
      title: "Contacto",
      subtitle: "Hablemos",
      description: "Escríbeme y me pondré en contacto contigo lo antes posible.",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando...",
      sent: "¡Mensaje enviado con éxito!",
      sendAnother: "Enviar otro mensaje",
      error: "Error al enviar",
      required: "Todos los campos son obligatorios.",
      invalidEmail: "Ingresa un correo válido.",
      messageMin: "El mensaje debe tener como mínimo 10 carácteres.",
      messageMax: "El mensaje no puede superar los 1000 caracteres.",
    },
    // Theme Toggle
    theme: {
      light: "Cambiar a modo claro",
      dark: "Cambiar a modo oscuro",
    },
    // Language Toggle
    language: {
      toggle: "Cambiar a inglés",
      current: "Español",
    },
    // Accessibility
    accessibility: {
      skipLink: "Saltar al contenido principal",
    },
    // Extra project fields (at root for compatibility)
    searchPlaceholder: "Buscar proyectos...",
    statusLabels: {
      development: "DESARROLLO",
      deployed: "PRODUCCIÓN",
    },
  },
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      strengths: "Strengths",
      experience: "Experience",
      certifications: "Certifications",
      projects: "Projects",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      ariaLabel: "Main navigation",
      menuAriaLabel: "Navigation menu",
    },
    // Hero
    hero: {
      greeting: "Hi, I'm",
      name: "Maria Serrano",
      role: "Full Stack Developer",
      tagline: "Building software. Connecting infrastructure.",
      cta: "View Projects",
      downloadCV: "Download CV",
      contact: "Contact",
      scroll: "Scroll",
    },
    // Profile
    profile: {
      title: "About Me",
      bio: "I am a Computer Engineering student with a hybrid profile that integrates Full Stack development logic and network infrastructure management. Thanks to my certified C1 English level, I focus on designing structured applications, optimizing operational flows, and solving complex problems through data-driven solutions.",
      availability: "Available for new opportunities",
      location: "Venezuela",
      email: "hola@mariaserrano.tech",
      technologies: "Technologies",
      education: "Education",
    },
    // Stats
    stats: {
      years: "Years of Experience",
      projects: "Completed Projects",
      technologies: "Mastered Technologies",
      english: "Certified C1 English",
    },
    // Strengths
    strengths: {
      title: "Strengths",
      subtitle: "What I do best",
    },
    // Experience
    experience: {
      title: "Experience",
      subtitle: "My professional journey",
    },
    // Certifications
    certifications: {
      title: "Certifications",
      subtitle: "My credentials",
      viewCredential: "View credential",
    },
    // Projects
    projects: {
      title: "Projects",
      subtitle: "Featured work",
      viewProject: "View Project",
      technologies: "Technologies",
      searchPlaceholder: "Search projects...",
    },
    // Contact
    contact: {
      title: "Contact",
      subtitle: "Let's talk",
      description: "Write to me and I'll get back to you as soon as possible.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      sending: "Sending...",
      sent: "Message sent successfully!",
      sendAnother: "Send another message",
      error: "Error sending",
      required: "All fields are required.",
      invalidEmail: "Please enter a valid email.",
      messageMin: "Message must be at least 10 characters.",
      messageMax: "Message cannot exceed 1000 characters.",
    },
    // Theme Toggle
    theme: {
      light: "Switch to light mode",
      dark: "Switch to dark mode",
    },
    // Language Toggle
    language: {
      toggle: "Switch to Spanish",
      current: "English",
    },
    // Accessibility
    accessibility: {
      skipLink: "Skip to main content",
    },
    // Extra project fields (at root for compatibility)
    searchPlaceholder: "Search projects...",
    statusLabels: {
      development: "DEVELOPMENT",
      deployed: "PRODUCTION",
    },
  },
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.es;
