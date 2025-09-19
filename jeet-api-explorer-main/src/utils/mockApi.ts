import { ApiResponse } from "@/components/ResponsePanel";

// Mock API responses for each route

const mockResponses: Record<string, any> = {
  "/": {
    name: "Jeet S. Mhatre",
    tagline: "Hii there! I'm Jeet, A Developer passionate about backend development and building efficient web solutions.",
    avatarUrl: "/images/jeet.jpg",
    description: "CSE undergrad with a strong foundation in GoLang, Node.js, REST APIs. Hackathon winner, tech community leader, and backend enthusiast.",
    location: "Pune, Maharashtra",
    availability: "Open to internships & collaborations",
    actions: [
      { method: "GET", path: "/resume.json", label: "View JSON Resume" },
      { method: "GET", path: "/resume.pdf", label: "Download PDF Resume" },
      { method: "GET", path: "/projects", label: "Explore Projects" },
      { method: "POST", path: "/contact", label: "Get In Touch" }
    ]
  },

  "/about": {
    title: "About Jeet S. Mhatre",
    description: "Developer with a passion for backend development, problem-solving, and building efficient web solutions.",
    bio: "Strong foundation in GoLang, Node.js, REST APIs. Proven through impactful internships, hackathon wins, and leadership in tech communities. Skilled in problem-solving, leadership, and communication.",
    skills: [
      {
        name: "Languages",
        desc: "Programming languages for backend and web development.",
        technologies: ["GoLang", "Java", "C++", "JavaScript", "Python"]
      },
      {
        name: "Web Development",
        desc: "Frameworks and tools for building web services.",
        technologies: ["Go-Fiber", "Node.js", "Express.js", "SQL", "MongoDB", "Cassandra DB"]
      },
      {
        name: "Tools & Platforms",
        desc: "DevOps, version control, and deployment.",
        technologies: ["Docker", "Git", "GitHub", "Linux", "Redis"]
      }
    ],
    experience: [
      {
        role: "Backend Development Intern",
        company: "Connect Wise LLP",
        duration: "June 2025 – July 2025",
        achievements: [
          "Contributed to SaaS Backup service using GoLang and microservices architecture",
          "Implemented services interacting with Kafka and Cassandra",
          "Used Docker for containerization and Git for version control",
          "Participated in sprint planning, documentation, and coordination via Jira and Confluence"
        ]
      }
    ]
  },


  "/projects": {
    projects: [
      {
        slug: "raidx",
        title: "RaidX – Live Score Streaming Platform",
        summary: "Real-time Kabaddi score streaming with team creation.",
        description: "Digital platform for Kabaddi matches, replacing traditional scoring with a real-time web interface. Features team creation, instant updates, and persistent data storage.",
        tech: ["Go (Fiber)", "MongoDB", "Web Sockets", "REST API", "Redis Cache"],
        status: "Prototype",
        endpoint: "GET /projects/raidx"
      },
      {
        slug: "url-shortener",
        title: "URL Shortener",
        summary: "High-performance URL shortener with persistent storage.",
        description: "A scalable URL shortener using Go, MySQL, Redis, and Docker. Features Redis caching for speed and Docker for deployment.",
        tech: ["Go (Fiber)", "MySQL", "Docker", "Redis", "Logrus"],
        status: "Production",
        endpoint: "GET /projects/url-shortener"
      },
      {
        slug: "cetalink",
        title: "Cetalink – One Stop Health Care Solution",
        summary: "AI-powered health platform for disease prediction and recommendations.",
        description: "Predicts diseases via symptom-based questionnaire and suggests nearby hospitals, pharmacies, and pathology centers. Integrates OpenAI and Google Maps APIs.",
        tech: ["MongoDB", "Express.js", "Node.js", "REST API", "OpenAI API", "Google Maps API"],
        status: "Beta",
        endpoint: "GET /projects/cetalink"
      }
    ],
  },


  "/projects/raidx": {
    title: "RaidX – Live Score Streaming Platform",
    description: "Real-time Kabaddi score streaming platform with team creation, instant updates, and persistent data storage.",
    tech: ["Go (Fiber)", "MongoDB", "Web Sockets", "REST API", "Redis Cache"],
    features: [
      "Real-time score streaming",
      "Team creation and management",
      "Digital interface for scoring",
      "Instant updates via Web Sockets",
      "Persistent data with MongoDB and Redis"
    ],
    endpoints: [
      {
        method: "GET",
        path: "/scores",
        description: "Retrieve live scores for ongoing matches",
        response: [
          { matchId: 1, teamA: "Raiders", teamB: "Defenders", scoreA: 32, scoreB: 28, status: "Live" }
        ]
      },
      {
        method: "POST",
        path: "/teams",
        description: "Create a new team",
        request: { name: "Team Name", players: ["Player1", "Player2"] },
        response: { teamId: 101, status: "created" }
      }
    ]
  },

  "/projects/url-shortener": {
    title: "URL Shortener",
    description: "High-performance URL shortener with persistent storage, Redis caching, and Docker deployment.",
    tech: ["Go (Fiber)", "MySQL", "Docker", "Redis", "Logrus"],
    features: [
      "Shorten URLs with unique codes",
      "Persistent storage in MySQL",
      "Redis caching for fast redirects",
      "Dockerized for easy deployment"
    ],
    endpoints: [
      {
        method: "POST",
        path: "/shorten",
        description: "Shorten a new URL",
        request: { url: "https://example.com" },
        response: { shortUrl: "https://sho.rt/abc123" }
      },
      {
        method: "GET",
        path: "/:code",
        description: "Redirect to original URL",
        response: { url: "https://example.com" }
      }
    ]
  },

  "/projects/cetalink": {
    title: "Cetalink – One Stop Health Care Solution",
    description: "AI-powered platform for disease prediction and healthcare recommendations.",
    tech: ["MongoDB", "Express.js", "Node.js", "REST API", "OpenAI API", "Google Maps API"],
    features: [
      "Symptom-based disease prediction",
      "Nearby hospital, pharmacy, and pathology suggestions",
      "OpenAI-powered recommendations",
      "Google Maps integration"
    ],
    endpoints: [
      {
        method: "POST",
        path: "/predict",
        description: "Predict disease based on symptoms",
        request: { symptoms: ["fever", "cough"] },
        response: { prediction: "Flu", confidence: 0.87 }
      },
      {
        method: "GET",
        path: "/recommendations",
        description: "Get nearby healthcare recommendations",
        response: [
          { type: "hospital", name: "City Hospital", distance: "2.1km" },
          { type: "pharmacy", name: "HealthPlus Pharmacy", distance: "1.2km" }
        ]
      }
    ]
  },

  "/projects/task-api": {
    title: "Task Management API",
    description: "A comprehensive RESTful API for task and project management with real-time collaboration features.",
    repository: "https://github.com/jeet/task-management-api",
    liveDemo: "https://task-api.jeetmhatre.dev",
    tech: ["Express.js", "MongoDB", "JWT", "WebSockets", "Node.js"],
    features: [
      "User authentication & authorization",
      "Project and task management",
      "Real-time updates",
      "File attachments",
      "Team collaboration"
    ],
    endpoints: [
      {
        method: "GET",
        path: "/tasks",
        description: "Get all tasks for authenticated user",
        response: [
          { id: 1, title: "Design Homepage", status: "in-progress", priority: "high", assignee: "jeet@example.com" },
          { id: 2, title: "Setup Database", status: "completed", priority: "medium", assignee: "jeet@example.com" }
        ]
      },
      {
        method: "POST",
        path: "/tasks",
        description: "Create a new task",
        request: { title: "Implement Authentication", description: "Add JWT-based auth", priority: "high" },
        response: { id: 3, title: "Implement Authentication", status: "todo", createdAt: "2024-01-10T10:00:00Z" }
      }
    ]
  },


  "/mycontact": {
  name: "Jeet S. Mhatre",
  email: "mhatrejeets@gmail.com",
  linkedin: {
    url: "https://linkedin.com/in/jeetsmhatre" ,
    label: "Connect on LinkedIn"
  },
  github: {
    url: "https://github.com/mhatrejeets" ,
    label: "Explore my GitHub"
  },
  location: "Mumbai / Pune, Maharashtra, India",
  bio: "Backend developer passionate about building scalable systems and making tech accessible to everyone. Currently pursuing B.Tech in CSE at MIT ADT University.",
  availability: "Open to internships, collaborations, and backend-focused freelance projects",
  social: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/jeetsmhatre",
      icon: "linkedin"
    },
    {
      platform: "GitHub",
      url: "https://github.com/mhatrejeets",
      icon: "github"
    },
    {
      platform: "Email",
      url: "mailto:mhatrejeets@gmail.com",
      icon: "mail"
    }
  ]
},


  "/demo": {
    title: "Interactive API Demo",
    description: "Experience how this portfolio works by making real API calls",
    steps: [
      {
        step: 1,
        action: "Select an endpoint from the sidebar",
        tip: "Each route represents a different aspect of my portfolio"
      },
      {
        step: 2,
        action: "Click Send to fetch JSON data",
        tip: "Watch how the request and response work in real-time"
      },
      {
        step: 3,
        action: "Explore the response in Pretty or Raw format",
        tip: "Use the collapsible JSON viewer to navigate complex data"
      },
      {
        step: 4,
        action: "Try different HTTP methods",
        tip: "POST requests like /contact include request body examples"
      }
    ],
    cta: {
      label: "Try It Now",
      path: "/projects/inventory-manager",
      description: "Start with a project endpoint to see detailed API documentation"
    },
    tips: [
      "All data is loaded dynamically - no pre-rendered content!",
      "This entire portfolio is built like a working API documentation",
      "Perfect for developers who think in endpoints and JSON responses"
    ]
  },

  "/docs": {
    title: "API Documentation",
    version: "1.0.0",
    baseUrl: "https://portfolio.jeetmhatre.dev",
    quickStart: [
      "GET / - Get basic profile information",
      "GET /projects - List all projects", 
      "GET /projects/{slug} - Get detailed project info",
      "POST /contact - Send a message"
    ],
    authentication: {
      type: "None required for public endpoints",
      note: "This is a demo portfolio API - all endpoints are public"
    },
    responseFormat: {
      description: "All responses return JSON with consistent structure",
      sample: {
        request: "GET /projects/inventory-manager",
        response: {
          title: "Project Title",
          description: "Project description",
          endpoints: "Array of available endpoints"
        }
      }
    },
    rateLimits: {
      description: "No rate limits for demo purposes",
      production: "In production: 100 requests per minute per IP"
    },
    errorHandling: {
      "404": "Resource not found",
      "400": "Bad request - check your parameters",
      "500": "Internal server error"
    }
  },

  "/experience": {
    experiences: [
      {
        role: "Backend Development Intern",
        company: "Connect Wise LLP",
        location: "Pune, Maharashtra",
        duration: "June 2025 – July 2025",
        endpoint: "/experience/backend-intern",
        achievements: [
          "Contributed to SaaS Backup service using GoLang and microservices architecture",
          "Implemented services interacting with Kafka and Cassandra",
          "Used Docker for containerization and Git for version control",
          "Participated in sprint planning, documentation, and coordination via Jira and Confluence"
        ]
      },
      {
        role: "Training & Placement Coordinator",
        organization: "CRTPC, MIT ADT University",
        location: "Pune, Maharashtra",
        duration: "Sept 2023 – Present",
        achievements: [
          "Facilitated communication between students and placement cell for smoother onboarding",
          "Part of more than 50+ campus placement drives, coordinating logistics and documentation and ensuring smooth execution",
          "Part of Organizing team for various technical and non-technical events, managing registrations, scheduling, and on-ground coordination"
        ]
      },
      {
        role: "Tech Team Member",
        organization: "Synapse Club",
        location: "MIT ADT University, Pune",
        duration: "Aug 2023 – Present",
        achievements: [
          "Led events for club projects and technical events",
          "Mentored juniors in web technologies and project architecture",
          "Organized coding challenges and hands-on workshops for 80+ students",
          "Collaborated with cross-functional teams to deliver seamless tech experiences during college fests"
        ]
      },
      {
        role: "Management Team Member",
        organization: "Microsoft Learn Student Club (MLSC)",
        location: "MIT ADT University, Pune",
        duration: "Aug 2023 – Present",
        achievements: [
          "Coordinated logistics and outreach for MLSC events and workshops",
          "Managed speaker sessions and community engagement initiatives",
          "Helped onboard new members and streamline internal communication",
        ]
      }
    ],
    summary: {
      totalExperiences: 4,
    }
  },

"/experience/backend-intern": {
  role: "Backend Development Intern",
  company: "Connect Wise LLP",
  location: "Pune, Maharashtra",
  duration: "June 2025 – July 2025",
  achievements: [
    "Developed and maintained backend services for a SaaS Backup product using GoLang, following microservices architecture principles to ensure scalability and modularity",
    "Designed RESTful APIs for data retrieval and service orchestration, ensuring high performance and reliability across distributed systems",
    "Integrated Apache Kafka for asynchronous communication between services, enabling real-time data streaming and decoupled service interactions",
    "Implemented data persistence and querying logic using Cassandra DB, optimizing for high availability and fault tolerance in a distributed environment",
    "Containerized services using Docker, streamlining deployment workflows and ensuring consistency across development and production environments",
    "Utilized Git for version control and collaborative development, managing feature branches, pull requests, and code reviews within a CI/CD pipeline",
    "Actively participated in Agile sprint planning and daily stand-ups, contributing to task breakdowns, estimations, and backlog grooming",
    "Documented technical workflows and service interfaces using Confluence, and tracked progress and issues via Jira for transparent team coordination",
    "Collaborated with cross-functional teams including DevOps and QA to ensure seamless integration, testing, and deployment of backend modules"
  ],
  tech_stack: [
    "GoLang",
    "Apache Kafka",
    "Cassandra DB",
    "Docker",
    "Git",
    "REST APIs",
    "Jira",
    "Confluence",
    "Microservices Architecture"
  ]
},


  "/resume": {
    personalInfo: {
      name: "Jeet S. Mhatre",
      email: "mhatrejeets@gmail.com",
      phone: "9270822797",
      location: "Pune, Maharashtra",
      linkedin: "https://linkedin.com/in/jeetsmhatre",
      github: "https://github.com/mhatrejeets"
    },
    summary: "Aspiring CSE student with a strong foundation in GoLang, Node.js, REST APIs. Hackathon winner, tech community leader, and backend enthusiast. Passionate about crafting efficient web solutions that solve real-world problems.",
    education: {
      degree: "B. Tech in Computer Science and Engineering",
      university: "MIT ADT University",
      location: "Pune, Maharashtra",
      duration: "Aug 2022 – May 2026",
      cgpa: 9.43,
      coursework: [
        "Web Development",
        "Database Management",
        "Computer Networks",
        "Object Oriented Programming",
        "Data Structures and Algorithms",
        "Operating Systems"
      ]
    },
    experience: [
      {
        role: "Backend Development Intern",
        company: "Connect Wise LLP",
        location: "Pune, Maharashtra",
        duration: "June 2025 – July 2025",
        achievements: [
          "Contributed to SaaS Backup service using GoLang and microservices architecture",
          "Implemented services interacting with Kafka and Cassandra",
          "Used Docker for containerization and Git for version control",
          "Participated in sprint planning, documentation, and coordination via Jira and Confluence"
        ]
      }
    ],
    projects: [
      {
        name: "RaidX – Live Score Streaming Platform",
        tech: ["Go (Fiber)", "MongoDB", "Web Sockets", "REST API", "Redis Cache"],
        description: "Real-time Kabaddi score streaming with team creation, digital interface, and instant updates.",
      },
      {
        name: "URL Shortener",
        tech: ["Go (Fiber)", "MySQL", "Docker", "Redis", "Logrus"],
        description: "High-performance URL shortener with persistent storage, Redis caching, and Docker deployment."
      },
      {
        name: "Cetalink – One Stop Health Care Solution",
        tech: ["MongoDB", "Express.js", "Node.js", "REST API", "OpenAI API", "Google Maps API"],
        description: "AI-powered platform for disease prediction and healthcare recommendations."
      }
    ],
    skills: {
      languages: ["GoLang", "Java", "C++", "JavaScript", "Python"],
      webDev: ["Go-Fiber", "Node.js", "Express.js", "SQL", "MongoDB", "Cassandra DB"],
      tools: ["Docker", "Git", "GitHub", "Linux", "Redis"],
      certifications: [
        "Delta Web Development",
        "Cisco Networking Basics",
        "Java & Python Spoken Tutorials",
        "AWS Cloud Foundations"
      ]
    },
    extracurricular: [
      "Winner of Idea Spark Hackathon",
      "Second Runner-up in Internal SIH Hackathon (560+ teams)",
      "Active member of Synapse Club (Tech Team)",
      "Microsoft Learn Student Club (Management Team)",
      "Training & Placement Coordinator at CRTPC",
      "Volunteered as event coordinator for technical fests and conferences"
    ]
  },

  "/help": {
    title: "API Routes & Help",
    description: "Complete list of available endpoints in this portfolio API",
    routes: [
      {
        method: "GET",
        path: "/",
        description: "Get basic profile and welcome information",
        params: "None",
        example: "GET /"
      },
      {
        method: "GET",
        path: "/about",
        description: "Detailed information about background and skills",
        params: "None",
        example: "GET /about"
      },
      {
        method: "GET",
        path: "/projects",
        description: "List all projects with summaries",
        params: "None",
        example: "GET /projects"
      },
      {
        method: "GET",
        path: "/projects/{slug}",
        description: "Detailed project information including API endpoints",
        params: "slug: project identifier",
        example: "GET /projects/inventory-manager"
      },
      {
        method: "GET",
        path: "/experience",
        description: "Professional experience and achievements",
        params: "None",
        example: "GET /experience"
      },
      {
        method: "GET",
        path: "/resume",
        description: "Resume in structured JSON format",
        params: "None",
        example: "GET /resume"
      },
      {
        method: "GET",
        path: "/resume.json",
        description: "Complete resume in JSON format",
        params: "None",
        example: "GET /resume.json"
      },
      {
        method: "GET",
        path: "/resume.pdf",
        description: "Download resume as PDF file",
        params: "None",
        example: "GET /resume.pdf"
      },
      {
        method: "GET",
        path: "/mycontact",
        description: "Personal contact and social links",
        params: "None",
        example: "GET /mycontact"
      },
      {
        method: "POST",
        path: "/contact",
        description: "Send a contact message",
        params: "Body: {name, email, message}",
        example: "POST /contact"
      },
      {
        method: "GET",
        path: "/demo",
        description: "Interactive demo instructions",
        params: "None",
        example: "GET /demo"
      },
      {
        method: "GET",
        path: "/docs",
        description: "API documentation and usage guide",
        params: "None",
        example: "GET /docs"
      },
      {
        method: "GET",
        path: "/testimonials",
        description: "Client testimonials and reviews",
        params: "None",
        example: "GET /testimonials"
      },
      {
        method: "GET",
        path: "/help",
        description: "Complete list of available endpoints in this portfolio API",
        params: "None",
        example: "GET /help"
      }
    ],
    usage: {
      baseUrl: "https://portfolio.jeetmhatre.dev",
      contentType: "application/json",
      methods: ["GET", "POST"],
      authentication: "Not required (public API)"
    },
    support: {
      email: "jeet@example.com",
      response: "Usually within 24 hours",
      documentation: "Built-in interactive documentation"
    }
  }
};

// Simulate network delay and return mock response
export async function makeApiCall(
  method: string,
  url: string,
  headers?: Record<string, string>,
  body?: string
): Promise<ApiResponse> {
  // Simulate network delay
  const delay = Math.random() * 800 + 200; // 200-1000ms
  await new Promise(resolve => setTimeout(resolve, delay));

  // Extract path from URL
  const path = url.startsWith('http') ? new URL(url).pathname : url;
  
  // Handle contact form submission
  if (method === "POST" && path === "/contact") {
    let requestData;
    try {
      requestData = body ? JSON.parse(body) : {};
    } catch {
      return {
        status: 400,
        statusText: "Bad Request",
        data: { error: "Invalid JSON in request body" },
        headers: { "Content-Type": "application/json" },
        responseTime: Math.round(delay),
        size: "0.1 KB"
      };
    }

    // Accept any body (even empty) and always return success

    return {
      status: 200,
      statusText: "OK",
      data: {
        status: "success",
        message: "Thanks for reaching out! I'll get back to you within 24 hours.",
        id: Math.random().toString(36).substr(2, 9),
        received: new Date().toISOString()
      },
      headers: { 
        "Content-Type": "application/json",
        "X-Response-Time": `${Math.round(delay)}ms`
      },
      responseTime: Math.round(delay),
      size: "0.2 KB"
    };
  }

  // Handle resume PDF download
  if (path === "/resume.pdf") {
    return {
      status: 200,
      statusText: "OK",
      data: {
        message: "PDF download would start in a real application",
        filename: "jeet-mhatre-resume.pdf",
        size: "105 KB",
        downloadUrl: "https://drive.google.com/file/d/1HvDt8YVD4aPHS2yOvOogQO9lmp_E6bqc/view?usp=sharing"
      },
      headers: { 
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=jeet-mhatre-resume.pdf"
      },
      responseTime: Math.round(delay),
      size: "245 KB"
    };
  }

  // Get mock data for the path
  const data = mockResponses[path];
  
  if (!data) {
    return {
      status: 404,
      statusText: "Not Found",
      data: { 
        error: "Endpoint not found",
        path: path,
        availableEndpoints: Object.keys(mockResponses)
      },
      headers: { "Content-Type": "application/json" },
      responseTime: Math.round(delay),
      size: "0.3 KB"
    };
  }

  // Calculate response size
  const jsonString = JSON.stringify(data);
  const sizeInBytes = new Blob([jsonString]).size;
  const sizeFormatted = sizeInBytes > 1024 
    ? `${(sizeInBytes / 1024).toFixed(1)} KB`
    : `${sizeInBytes} B`;

  return {
    status: 200,
    statusText: "OK",
    data: data,
    headers: { 
      "Content-Type": "application/json",
      "X-Response-Time": `${Math.round(delay)}ms`,
      "Cache-Control": "public, max-age=300"
    },
    responseTime: Math.round(delay),
    size: sizeFormatted
  };
}