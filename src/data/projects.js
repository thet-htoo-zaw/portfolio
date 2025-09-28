export const projects = [
  {
    id: 1,
    title: "Enterprise Microservices Platform",
    description: "A comprehensive microservices architecture built with Spring Boot, featuring service discovery, API gateway, and distributed tracing. Handles 10M+ requests daily with 99.9% uptime.",
    technologies: ["Java", "Spring Boot", "Spring Cloud", "Docker", "Kubernetes", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    category: "Backend"
  },
  {
    id: 2,
    title: "E-Commerce REST API",
    description: "High-performance REST API for e-commerce platform with JWT authentication, payment integration, and real-time inventory management. Built with Spring Security and Redis caching.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Redis", "MySQL", "Stripe API"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    category: "Backend"
  },
  {
    id: 3,
    title: "Real-time Chat Application",
    description: "WebSocket-based chat application with Spring Boot backend and React frontend. Features include group chats, file sharing, and message encryption.",
    technologies: ["Java", "Spring Boot", "WebSocket", "React", "PostgreSQL", "JWT"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    category: "Full Stack"
  },
  {
    id: 4,
    title: "Task Management System",
    description: "Agile project management tool with Spring Boot backend and Angular frontend. Features include Kanban boards, time tracking, and team collaboration.",
    technologies: ["Java", "Spring Boot", "Angular", "MongoDB", "Docker", "JWT"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: false,
    category: "Full Stack"
  },
  {
    id: 5,
    title: "Banking API Gateway",
    description: "Secure API gateway for banking services with rate limiting, authentication, and monitoring. Built with Spring Cloud Gateway and integrated with OAuth2.",
    technologies: ["Java", "Spring Cloud Gateway", "OAuth2", "Redis", "Prometheus", "Grafana"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: false,
    category: "Backend"
  },
  {
    id: 6,
    title: "Data Analytics Dashboard",
    description: "Real-time data processing and visualization platform using Spring Boot and Apache Kafka. Processes millions of events and provides interactive dashboards.",
    technologies: ["Java", "Spring Boot", "Apache Kafka", "React", "PostgreSQL", "Docker"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: false,
    category: "Full Stack"
  }
]

export const featuredProjects = projects.filter(project => project.featured)
export const otherProjects = projects.filter(project => !project.featured)
