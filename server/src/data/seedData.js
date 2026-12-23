export const seedData = {
  profile: {
    name: 'Ankit Nakum',
    role: 'Full Stack Web Developer',
    animatedTitles: [
      'Full Stack Web Developer',
      'React.js Developer',
      'Node.js Developer',
      'MongoDB Developer',
      'Creative Problem Solver',
    ],
    heroDescription:
      'I build modern, responsive, and dynamic web applications using modern frontend and backend technologies.',
    aboutIntro:
      'Motivated and detail-oriented BCA graduate with strong knowledge of HTML5, CSS3, JavaScript, and React.js. Experienced in developing responsive and user-friendly web applications using reusable React components, React Router, API integration, and modern JavaScript concepts.',
    aboutEducationSummary:
      'Currently pursuing Master of Computer Applications (MCA) at L D Arts College, Ahmedabad (July 2025 – May 2027), after completing Bachelor of Computer Applications (BCA) at T N Rao College, Rajkot with CGPA 8.08.',
    aboutInterests: [
      'Full Stack Web Development',
      'Modern Frontend Architecture with React.js',
      'REST API Design with Node.js',
      'Database Modeling with MongoDB',
      'Responsive UI & Clean Code',
    ],
    careerObjective:
      'To contribute to impactful web applications as a Full Stack Web Developer where I can apply my strengths in React.js, Node.js, and MongoDB while continuously learning modern software engineering practices.',
    strengths: [
      'Detail-oriented & analytical thinker',
      'Strong foundation in reusable React components',
      'Fast learner & adaptable team player',
      'Committed to responsive, user-friendly UI',
    ],
    location: 'Gujarat, India',
    email: 'nakumankit999@gmail.com',
    phone: '7383654418',
    profilePhotoUrl: '/uploads/profile.jpg',
    availabilityText: 'Open to Full-Time & Internship Roles',
  },

  skills: [
    {
      name: 'HTML5',
      category: 'Frontend Development',
      iconKey: 'html5',
      description: 'Semantic markup, accessible document structure, and modern web standards.',
      order: 1,
    },
    {
      name: 'CSS3',
      category: 'Frontend Development',
      iconKey: 'css3',
      description: 'Responsive layouts with Flexbox, Grid, modern animations, and cross-browser styling.',
      order: 2,
    },
    {
      name: 'JavaScript',
      category: 'Frontend Development',
      iconKey: 'javascript',
      description: 'Modern ES6+ syntax, asynchronous programming, DOM manipulation, and API integration.',
      order: 3,
    },
    {
      name: 'React.js',
      category: 'Frontend Development',
      iconKey: 'react',
      description: 'Reusable component architecture, React Router, state management, and dynamic UIs.',
      order: 4,
    },
    {
      name: 'Node.js',
      category: 'Backend Development',
      iconKey: 'nodejs',
      description: 'Building scalable server-side applications and RESTful APIs with JavaScript.',
      order: 5,
    },
    {
      name: 'MongoDB',
      category: 'Database',
      iconKey: 'mongodb',
      description: 'Document-oriented NoSQL data modeling, queries, and schema design for web apps.',
      order: 6,
    },
  ],

  projects: [
    {
      title: 'RECIPE',
      slug: 'recipe',
      shortDescription:
        'A responsive recipe web application built with React featuring dynamic recipe data and an intuitive interface for exploring recipes and ingredients.',
      fullDescription:
        'Developed a recipe web application using React with dynamic recipe data, responsive layouts, and a user-friendly interface for exploring recipes and ingredients across desktop and mobile devices.',
      screenshotUrl: '',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      category: 'Frontend Web App',
      liveUrl: 'https://recipe-react-qkr0.onrender.com/',
      githubUrl: 'https://github.com/',
      featured: true,
      highlights: [
        'Dynamic recipe data rendering',
        'Clean, responsive layout across devices',
        'User-friendly exploration of recipes and ingredients',
      ],
      order: 1,
    },
    {
      title: 'NEWSBOX',
      slug: 'newsbox',
      shortDescription:
        'A responsive news web application built with React for browsing dynamic articles and updates in a clean, readable layout.',
      fullDescription:
        'Built NEWSBOX as a dynamic React web application focused on presenting news content cleanly with responsive layouts and reusable UI components for smooth browsing across screen sizes.',
      screenshotUrl: '',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      category: 'Frontend Web App',
      liveUrl: 'https://news-react-w9xh.onrender.com/',
      githubUrl: 'https://github.com/',
      featured: true,
      highlights: [
        'Dynamic news content interface',
        'Reusable React component structure',
        'Responsive design for mobile and desktop reading',
      ],
      order: 2,
    },
    {
      title: 'GAME-INFORMATION',
      slug: 'game-information',
      shortDescription:
        'A responsive gaming web application using React with API integration, dynamic routing, and reusable components.',
      fullDescription:
        'Developed a responsive gaming information web application using React featuring live API integration, dynamic routing, and reusable components to deliver an interactive user experience.',
      screenshotUrl: '',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      category: 'Frontend Web App',
      liveUrl: 'https://game-react-tmtn.onrender.com/',
      githubUrl: 'https://github.com/',
      featured: true,
      highlights: [
        'External API integration for gaming data',
        'Dynamic client-side routing with React Router',
        'Reusable component architecture for interactive UI',
      ],
      order: 3,
    },
    {
      title: 'Product Explorer',
      slug: 'product-explorer',
      shortDescription:
        'A responsive product browsing application built with React.js featuring product listings, detail pages, search functionality, and React Router.',
      fullDescription:
        'Built a responsive product browsing application using React.js, featuring product listings, dedicated product detail pages, real-time search functionality, reusable components, and React Router for seamless navigation.',
      screenshotUrl: '',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      category: 'Frontend Web App',
      liveUrl: 'https://product-react-vgqa.onrender.com/',
      githubUrl: 'https://github.com/',
      featured: true,
      highlights: [
        'Interactive product listings and detail pages',
        'Real-time search functionality',
        'Seamless navigation using React Router',
      ],
      order: 4,
    },
  ],

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'L D Arts College',
      location: 'Ahmedabad, Gujarat',
      duration: 'July 2025 – May 2027',
      grade: 'Pursuing',
      description: 'Advancing expertise in software engineering, web technologies, and database systems.',
      order: 1,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'T N Rao College',
      location: 'Rajkot, Gujarat',
      duration: 'March 2022 – April 2025',
      grade: 'CGPA 8.08',
      description: 'Built strong fundamentals in computer applications, programming, and full-stack web development.',
      order: 2,
    },
    {
      degree: '12th Commerce',
      institution: 'V M Ghelani Boys High School',
      location: 'Bhanvad, Gujarat',
      duration: 'March 2020 – April 2022',
      grade: 'Completed',
      description: 'Higher secondary education in Commerce.',
      order: 3,
    },
  ],

  experience: [
    {
      company: 'Gujarat Infotech Limited',
      position: 'Back Office – PNB Department',
      duration: '2 Months',
      location: 'Gujarat, India',
      responsibilities: [
        'Worked in the Back Office team of the PNB department (PNB Fi).',
        'Handled day-to-day back office operations with accuracy and attention to detail.',
      ],
      technologies: [],
      order: 1,
    },
  ],

  certifications: [
    {
      title: 'C Language Certification',
      issuer: 'Academic Certification',
      date: '',
      credentialUrl: '',
      description: 'Foundational certification in C programming concepts, logic building, and problem solving.',
      order: 1,
    },
  ],

  achievements: [
    {
      title: 'Hardware Workshop',
      organization: 'College Workshop',
      date: '',
      description: 'Participated in a hands-on hardware workshop exploring computer components and assembly fundamentals.',
      order: 1,
    },
    {
      title: 'Certificate in Quiz Competition',
      organization: 'Quiz Competition',
      date: '',
      description: 'Earned a certificate recognizing participation and performance in a technical/academic quiz competition.',
      order: 2,
    },
  ],

  socialLinks: [
    {
      platform: 'GitHub',
      label: 'GitHub',
      url: 'https://github.com/',
      iconKey: 'github',
      order: 1,
    },
    {
      platform: 'LinkedIn',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/',
      iconKey: 'linkedin',
      order: 2,
    },
    {
      platform: 'Email',
      label: 'nakumankit999@gmail.com',
      url: 'mailto:nakumankit999@gmail.com',
      iconKey: 'mail',
      order: 3,
    },
  ],
};
