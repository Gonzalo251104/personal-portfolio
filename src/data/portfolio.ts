/**
 * Personal profile details of the developer.
 */
export const personalInfo = {
  name: 'Gonzalo Carhuancote',
  nickname: 'GGonzalone',
  role: 'Full-Stack Developer',
  email: 'gonzaloacd@outlook.com',
  location: 'Lima, Perú',
  resumeUrl: '/resume.pdf',
};

/**
 * List of social links pointing to external developer profiles.
 */
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Gonzalo251104', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/gonzalo-carhuancote-dominguez-9aa00a2aa', icon: 'Linkedin' },
];

/**
 * Represents a single technology skill name and icon.
 */
export interface Skill {
  /** The name of the technology. */
  name: string;
  /** Optional icon descriptor for rendering custom SVG paths or icon components. */
  icon?: string;
}

/**
 * Groups skills together into specific technical categories.
 */
export interface SkillCategory {
  /** The human-readable title of the category. */
  title: string;
  /** The translation key pointing to localized resources in JSON files. */
  translationKey: string;
  /** Array of skills within this category. */
  skills: Skill[];
}

/**
 * Categorized collection of all core developer skills.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    translationKey: 'frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'Vue.js' },
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    title: 'Backend',
    translationKey: 'backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'PHP' },
      { name: 'Laravel' },
      { name: 'Python' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'REST APIs' },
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

/**
 * Defines the properties representing a single project entry.
 */
export interface Project {
  /** Unique string identifier for the project. */
  id: string;
  /** Title of the project. */
  title: string;
  /** English description of the project. */
  description: string;
  /** Spanish translation of the project description. */
  descriptionEs: string;
  /** Path to the project cover image asset. */
  image: string;
  /** Technologies used in the project. */
  tags: string[];
  /** External GitHub repository URL. */
  githubUrl: string;
  /** Live application URL. */
  liveUrl: string;
  /** Whether the project should be highlighted on the landing page. */
  featured: boolean;
}

/**
 * List of featured and secondary developer projects.
 */
export const projects: Project[] = [
  {
    id: 'platox-website',
    title: 'PlatoX Website',
    description: 'A responsive landing page for PlatoX featuring multilingual support (EN/ES) and a modern user interface.',
    descriptionEs: 'Una página de aterrizaje responsiva para PlatoX con soporte multilingüe (EN/ES) y una interfaz de usuario moderna.',
    image: '/images/projects/platox-website.png',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/Gonzalo251104/platox-website',
    liveUrl: 'https://gonzalo251104.github.io/platox-website/',
    featured: true,
  },
  {
    id: 'platox-api',
    title: 'PlatoX API',
    description: 'A mock REST API gateway built for PlatoX using JSON Server and Vercel to simulate backend database operations.',
    descriptionEs: 'Una API REST simulada construida para PlatoX usando JSON Server y Vercel para simular operaciones de base de datos.',
    image: '/images/projects/platox-api.png',
    tags: ['Node.js', 'Express', 'JSON Server', 'Vercel', 'REST API'],
    githubUrl: 'https://github.com/Gonzalo251104/platox-api',
    liveUrl: 'https://platox-api.vercel.app',
    featured: true,
  },
  {
    id: 'ahorrashop',
    title: 'AhorraShop',
    description: 'An interactive web application designed to help users track local prices, manage shopping lists, and optimize grocery budgets.',
    descriptionEs: 'Una aplicación web interactiva diseñada para ayudar a los usuarios a rastrear precios locales, gestionar listas de compras y optimizar presupuestos.',
    image: '/images/projects/ahorrashop.png',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
    githubUrl: 'https://github.com/Gonzalo251104/AhorraShop',
    liveUrl: 'https://gonzalo251104.github.io/AhorraShop/',
    featured: true,
  },
  {
    id: 'game-website',
    title: 'Retro Game Arena',
    description: 'A visually rich gaming landing page showcasing retro and modern games with smooth CSS animations and hover effects.',
    descriptionEs: 'Una página de aterrizaje de juegos visualmente enriquecida que muestra juegos retro y modernos con animaciones CSS fluidas y efectos hover.',
    image: '/images/projects/game-website.png',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid', 'Animations'],
    githubUrl: 'https://github.com/Gonzalo251104/game-website',
    liveUrl: 'https://gonzalo251104.github.io/game-website/',
    featured: false,
  },
  {
    id: 'todo-list',
    title: 'Interactive Task Planner',
    description: 'A clean and modern task management web application featuring custom categories, task prioritization, and local storage state persistence.',
    descriptionEs: 'Una aplicación web de gestión de tareas limpia y moderna con categorías personalizadas, priorización de tareas y persistencia de estado local.',
    image: '/images/projects/todo-list.png',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
    githubUrl: 'https://github.com/Gonzalo251104/todo-list',
    liveUrl: 'https://gonzalo251104.github.io/todo-list/',
    featured: false,
  },
];

/**
 * Defines the properties representing a professional experience timeline entry.
 */
export interface Experience {
  /** Unique string identifier for the experience entry. */
  id: string;
  /** Company name. */
  company: string;
  /** English job title or role. */
  role: string;
  /** Spanish job title or role. */
  roleEs: string;
  /** Duration or period of employment. */
  period: string;
  /** English description of achievements and tasks. */
  description: string[];
  /** Spanish description of achievements and tasks. */
  descriptionEs: string[];
  /** Key technologies used during this experience. */
  technologies: string[];
}

/**
 * List of professional experience milestones.
 */
export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'NEONHOUSELED S.A.C.',
    role: 'Full-Stack Web Developer Intern',
    roleEs: 'Practicante Preprofesional de Desarrollo Web (Fullstack)',
    period: 'April 2026 - Present',
    description: [
      'Focused on front-end and back-end code refactoring, debugging, and web application optimization.',
      'Worked with technologies such as Laravel, React, JavaScript, and MySQL, utilizing Git for version control and completing team tasks.',
    ],
    descriptionEs: [
      'Enfocado en la refactorización y mejora de código en frontend y backend, realizando debugging y optimización de aplicaciones web.',
      'Trabajo con tecnologías como Laravel, React, JavaScript y MySQL, utilizando Git para el control de versiones y cumpliendo con tareas asignadas en equipo.',
    ],
    technologies: ['Laravel', 'React', 'JavaScript', 'MySQL', 'Git'],
  },
  {
    id: 'exp-2',
    company: 'Mygaui Gaming S.A.C.',
    role: 'IT Support Intern (Systems Department)',
    roleEs: 'Practicante Preprofesional de Soporte Técnico (Área de Sistemas)',
    period: 'Jan 2026 - Apr 2026',
    description: [
      'Provided technical hardware and software support to users, including troubleshooting and incident resolution.',
      'Managed networks and connectivity (IP, access points, and switches), alongside installation and maintenance of cabling for PCs, IP phones, servers, and biometric systems.',
      'Configured network devices, provided remote support, and managed inventory of technological equipment.',
    ],
    descriptionEs: [
      'Soporte técnico a usuarios en hardware y software, incluyendo diagnóstico y resolución de incidencias.',
      'Gestión de redes y conectividad (IP, access points y switches), así como instalación y mantenimiento de cableado para PCs, teléfonos IP, servidores y sistemas biométricos.',
      'Configuración de dispositivos de red, soporte remoto y gestión de inventario de equipos tecnológicos.',
    ],
    technologies: ['Linux', 'Windows Server', 'Cisco Packet Tracer', 'Networking'],
  },
];
