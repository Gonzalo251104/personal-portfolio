export const personalInfo = {
  name: 'Gonzalo Carhuancote',
  nickname: 'GGonzalone',
  role: 'Full-Stack Developer',
  email: 'gonzalo@example.com',
  location: 'San José, Costa Rica',
  resumeUrl: '/resume.pdf',
};

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/ggonzalo', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/ggonzalo', icon: 'Linkedin' },
  { name: 'Twitter', url: 'https://twitter.com/ggonzalo', icon: 'Twitter' },
];

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  translationKey: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    translationKey: 'frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Framer Motion' },
      { name: 'Redux' },
    ],
  },
  {
    title: 'Backend',
    translationKey: 'backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'Python' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'GraphQL' },
      { name: 'REST APIs' },
      { name: 'Prisma' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    translationKey: 'devops',
    skills: [
      { name: 'Docker' },
      { name: 'AWS' },
      { name: 'CI/CD' },
      { name: 'GitHub Actions' },
      { name: 'Vercel' },
      { name: 'Linux' },
    ],
  },
  {
    title: 'Tools & Others',
    translationKey: 'tools',
    skills: [
      { name: 'Git' },
      { name: 'Figma' },
      { name: 'VS Code' },
      { name: 'Jira' },
      { name: 'Agile/Scrum' },
      { name: 'Testing' },
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  descriptionEs: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'project-atlas',
    title: 'Project Atlas',
    description: 'A real-time collaborative project management platform with kanban boards, team chat, and automated workflow pipelines.',
    descriptionEs: 'Una plataforma colaborativa de gestión de proyectos en tiempo real con tableros kanban, chat de equipo y pipelines de flujo de trabajo automatizados.',
    image: '/images/projects/atlas.png',
    tags: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/ggonzalo/project-atlas',
    liveUrl: 'https://atlas-app.vercel.app',
    featured: true,
  },
  {
    id: 'nexus-api',
    title: 'Nexus API Gateway',
    description: 'A high-performance API gateway with rate limiting, authentication middleware, request transformation, and comprehensive monitoring dashboards.',
    descriptionEs: 'Un API gateway de alto rendimiento con limitación de tasa, middleware de autenticación, transformación de solicitudes y dashboards de monitoreo.',
    image: '/images/projects/nexus.png',
    tags: ['TypeScript', 'Express', 'Redis', 'GraphQL', 'AWS'],
    githubUrl: 'https://github.com/ggonzalo/nexus-api',
    liveUrl: 'https://nexus-api.vercel.app',
    featured: true,
  },
  {
    id: 'pulse-analytics',
    title: 'Pulse Analytics',
    description: 'An interactive analytics dashboard with real-time data visualization, custom report generation, and predictive insights powered by ML models.',
    descriptionEs: 'Un dashboard analítico interactivo con visualización de datos en tiempo real, generación de reportes personalizados e insights predictivos con modelos ML.',
    image: '/images/projects/pulse.png',
    tags: ['Next.js', 'Python', 'D3.js', 'TensorFlow', 'MongoDB'],
    githubUrl: 'https://github.com/ggonzalo/pulse-analytics',
    liveUrl: 'https://pulse-dash.vercel.app',
    featured: true,
  },
  {
    id: 'echo-messenger',
    title: 'Echo Messenger',
    description: 'An end-to-end encrypted messaging application with voice calls, file sharing, and self-destructing messages.',
    descriptionEs: 'Una aplicación de mensajería con cifrado de extremo a extremo, llamadas de voz, compartir archivos y mensajes autodestructivos.',
    image: '/images/projects/echo.png',
    tags: ['React Native', 'Firebase', 'WebRTC', 'Node.js'],
    githubUrl: 'https://github.com/ggonzalo/echo-messenger',
    liveUrl: 'https://echo-msg.vercel.app',
    featured: false,
  },
];

export interface Experience {
  id: string;
  company: string;
  role: string;
  roleEs: string;
  period: string;
  description: string[];
  descriptionEs: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'TechCorp Solutions',
    role: 'Senior Full-Stack Developer',
    roleEs: 'Desarrollador Full-Stack Senior',
    period: '2023 - Present',
    description: [
      'Led the architecture and development of a microservices-based platform serving 50K+ daily active users.',
      'Implemented CI/CD pipelines that reduced deployment time by 60% and improved release reliability.',
      'Mentored a team of 4 junior developers, conducting code reviews and establishing coding standards.',
    ],
    descriptionEs: [
      'Lideré la arquitectura y desarrollo de una plataforma basada en microservicios sirviendo a más de 50K usuarios activos diarios.',
      'Implementé pipelines CI/CD que redujeron el tiempo de despliegue en un 60% y mejoraron la confiabilidad de los releases.',
      'Mentoré a un equipo de 4 desarrolladores junior, realizando revisiones de código y estableciendo estándares.',
    ],
    technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL'],
  },
  {
    id: 'exp-2',
    company: 'DataFlow Inc.',
    role: 'Full-Stack Developer',
    roleEs: 'Desarrollador Full-Stack',
    period: '2021 - 2023',
    description: [
      'Developed and maintained a data analytics platform processing over 2M events daily.',
      'Built responsive dashboard interfaces with real-time data visualization using D3.js and WebSockets.',
      'Optimized database queries resulting in 40% improvement in API response times.',
    ],
    descriptionEs: [
      'Desarrollé y mantuve una plataforma de análisis de datos procesando más de 2M de eventos diarios.',
      'Construí interfaces de dashboard responsivas con visualización de datos en tiempo real usando D3.js y WebSockets.',
      'Optimicé consultas de base de datos resultando en una mejora del 40% en tiempos de respuesta de API.',
    ],
    technologies: ['Vue.js', 'Python', 'MongoDB', 'Redis', 'GraphQL'],
  },
  {
    id: 'exp-3',
    company: 'WebCraft Studio',
    role: 'Frontend Developer',
    roleEs: 'Desarrollador Frontend',
    period: '2019 - 2021',
    description: [
      'Designed and implemented pixel-perfect UIs for 15+ client projects across various industries.',
      'Introduced component-driven development practices that improved team velocity by 35%.',
      'Collaborated closely with UX designers to translate Figma prototypes into production-ready interfaces.',
    ],
    descriptionEs: [
      'Diseñé e implementé interfaces pixel-perfect para más de 15 proyectos de clientes en diversas industrias.',
      'Introduje prácticas de desarrollo basado en componentes que mejoraron la velocidad del equipo en un 35%.',
      'Colaboré estrechamente con diseñadores UX para traducir prototipos de Figma a interfaces listas para producción.',
    ],
    technologies: ['React', 'TypeScript', 'SASS', 'Storybook', 'Jest'],
  },
];
