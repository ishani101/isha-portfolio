export const profile = {
  name: 'Isha Bhalala',
  role: 'Full Stack Developer',
  headline: 'Building thoughtful digital experiences, from pixel to product.',
  email: 'ishabhalala10@gmail.com',
  phone: '+91 8866675027',
  location: 'Surat, Gujarat, India',
  linkedin: 'https://www.linkedin.com/in/isha-undefined-367635378',
  resume: '/isha-bhalala-resume.pdf',
  summary: 'Full Stack Developer skilled in React.js, Node.js, JavaScript, HTML, CSS, and MongoDB, with hands-on project experience. I enjoy building responsive user interfaces, connecting APIs, and creating practical web applications with clean, user-friendly experiences.'
}

// Contact form: get a free Access Key from https://web3forms.com and paste it here.
// This key is not a password, so it is safe to keep in the code.
// While it is empty, the form opens the visitor's email app instead.
export const web3formsKey = '2db2ab8b-dfe2-49bb-b2ea-1df18ecbc8b2'

export const projects = [
  {
    number: '01',
    featured: true,
    category: 'FULL STACK / PROJECT MANAGEMENT',
    title: 'TaskFlow: Smart Project Management Platform',
    description: 'A full-stack project management app with Kanban boards, calendar, Gantt timeline, team chat, file sharing, reports and an AI assistant. Every change appears live for the whole team, and each role sees only the projects it belongs to.',
    tags: ['React 19', 'Node.js', 'Express.js', 'Server-Sent Events', 'Claude API'],
    color: 'lilac',
    icon: '✦',
    image: '/images/projects/taskflow-overview.webp',
    imageAlt: 'TaskFlow overview dashboard with project stats and charts',
    highlights: [
      'Real-time updates with Server-Sent Events: move a card and teammates see it instantly',
      'Secure login with scrypt password hashing, signed tokens and Admin / Manager / Employee roles',
      'Drag-and-drop Kanban, calendar and Gantt timeline, plus CSV and PDF reports',
      'AI chat that answers questions about projects and deadlines'
    ],
    // demo video inside this website (frontend/public/videos)
    video: '/videos/taskflow-demo.mp4',
    // paste the links between the quotes once the project is on GitHub / deployed,
    // e.g. github: 'https://github.com/your-username/taskflow'
    github: '',
    demo: ''
  },
  {
    number: '02',
    category: 'FULL STACK / E-COMMERCE',
    title: 'Aranya: Furniture E-commerce Store',
    description: 'A complete online furniture store with 55 products, shop filters, product pages with a zoom gallery, wishlist, cart drawer and checkout. The Express API serves the catalog, validates coupons and saves orders.',
    tags: ['React', 'Vite', 'Node.js', 'Express.js', 'REST API'],
    color: 'rose',
    icon: '✳',
    image: '/images/projects/aranya-home.webp',
    imageAlt: 'Aranya furniture store home page with a showroom hero section',
    highlights: [
      'Shop with category, price and sort filters, plus search',
      'Cart drawer, coupon codes and cash-on-delivery checkout',
      'Interactive 3D photo ring, tilt cards and coverflow product showcase',
      'Fully responsive, from mobile to wide desktop'
    ],
    video: '/videos/aranya-demo.mp4',
    github: '',
    demo: ''
  },
  {
    number: '03',
    category: 'FULL STACK / MONITORING DASHBOARD',
    title: 'PulseBoard Pro: API Monitoring & Store Analytics',
    description: 'A live dashboard that checks websites and APIs on a schedule, tracks uptime and response time, opens incidents and sends Slack / Discord alerts. It also includes a product manager with store analytics and CSV export.',
    tags: ['React', 'Node.js', 'Express.js', 'Server-Sent Events', 'SVG Charts'],
    color: 'lilac',
    icon: '◈',
    image: '/images/projects/pulseboard-store.webp',
    imageAlt: 'PulseBoard store overview with revenue stats and best-selling products',
    highlights: [
      'Scheduled uptime checks with live updates over Server-Sent Events',
      'Incidents, public status page and Slack / Discord alerts',
      'Custom-built charts: area, forecast, heatmap, 3D bars and gauges',
      'Secure login with rate limiting, command palette and theme customizer'
    ],
    video: '/videos/pulseboard-demo.mp4',
    github: '',
    demo: ''
  }
]

export const skills = [
  { name: 'React.js', group: 'FRONTEND', level: 88 },
  { name: 'JavaScript', group: 'FRONTEND', level: 86 },
  { name: 'HTML', group: 'FRONTEND', level: 92 },
  { name: 'CSS', group: 'FRONTEND', level: 90 },
  { name: 'Bootstrap', group: 'FRONTEND', level: 84 },
  { name: 'Node.js', group: 'BACKEND', level: 78 },
  { name: 'Express.js', group: 'BACKEND', level: 74 },
  { name: 'MongoDB', group: 'DATABASE', level: 78 },
  { name: 'MySQL', group: 'DATABASE', level: 72 },
  { name: 'C', group: 'PROGRAMMING', level: 76 },
  { name: 'C++', group: 'PROGRAMMING', level: 72 },
  { name: 'Python', group: 'PROGRAMMING', level: 68 },
  { name: 'GitHub', group: 'TOOLS', level: 72 }
]

export const experience = [
  {
    period: 'JUL 2025 — OCT 2026',
    role: 'Full Stack Developer',
    company: 'Master Technolabs',
    description: 'Developed and maintained responsive web applications using modern web technologies. Worked on frontend and backend development to improve website functionality and performance, collaborating with a team to build user-friendly websites.'
  },
  {
    period: 'JAN 2025 — APR 2025',
    role: 'Full Stack Development · Course-Based Work',
    company: 'CodeSign Multimedia Institute',
    description: 'Developed and improved websites as part of a full-stack development learning program, applying practical skills across frontend and backend technologies.'
  }
]

export const education = [
  {
    period: 'JUL 2020 — APR 2021',
    qualification: 'Bachelor of Commerce (B.Com)',
    institute: 'Smt. R. K. Vaghasiya Commerce Mahila College, Amreli',
    detail: 'Undergraduate degree with a focus on business fundamentals.'
  },
  {
    period: 'FEB 2024 — MAR 2025',
    qualification: 'Full Stack Development Course',
    institute: 'CodeSign Multimedia Institute, Surat',
    detail: 'Training in React.js, Node.js, Express, MongoDB, HTML, CSS, and JavaScript.'
  }
]

export const languages = ['English', 'Hindi', 'Gujarati']

export const socialLinks = {
  linkedin: profile.linkedin,
  email: `mailto:${profile.email}`
}
