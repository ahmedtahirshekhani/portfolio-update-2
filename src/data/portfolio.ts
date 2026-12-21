export const profile = {
  name: "Ahmed Tahir Shekhani",
  shortName: "Ahmed Shekhani",
  title: "Software Engineer",
  headline: "Python, APIs, Kubernetes, and TypeScript",
  location: "Frankfurt, Germany",
  email: "ahmedtahir.developer@gmail.com",
  phone: "+49 178 6141157",
  phoneHref: "tel:+491786141157",
  website: "https://ahmedtahir.me",
  github: "https://github.com/ahmedtahirshekhani",
  linkedin: "https://www.linkedin.com/in/ahmedtahirshekhani2",
  stackoverflow:
    "https://stackoverflow.com/users/12695074/ahmed-tahir-shekhani",
  cvPath: "/CV.pdf",
  summary:
    "Software Engineer with 3+ years building production Python services, REST APIs, and React / TypeScript interfaces at Procter & Gamble and Careem (Uber Inc.). I ship features from the data model through tests and a release on Docker and Kubernetes. Thesis work at VACUUMSCHMELZE applies machine learning to defect detection.",
  about: [
    "I work across backend services, cloud infrastructure, and operator-facing interfaces. At Procter & Gamble I own an internal workflow platform for Net Zero and Zero Waste verification, and previously built real-time event pipelines, LangGraph agents, and diagnostic tools for manufacturing operations.",
    "Before moving to Germany, I built high-throughput Python and Go services at Careem for real-time workflows used by millions of daily active users. I care about measurable reliability: tests, observability, and APIs that stay understandable after the first release.",
    "I am completing an M.Sc. in High Integrity Systems at Frankfurt University of Applied Sciences, supported by a two-year Deutschlandstipendium. I hold a B.S. in Computer Science from LUMS, where I graduated on the Dean's Honor List.",
  ],
  availability: "Open to software engineering roles in Germany",
  languages: [
    { name: "English", level: "C2 · Fluent" },
    { name: "German", level: "B1 · Working proficiency" },
    { name: "Urdu / Hindi", level: "Native" },
  ],
};

export const highlights = [
  { value: "3+", label: "Years of production engineering" },
  { value: "P&G", label: "Current working student role" },
  { value: "Careem", label: "Python and Go services at scale" },
  { value: "1.7", label: "M.Sc. grade, High Integrity Systems" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const experience = [
  {
    role: "Python Software Engineer — Product Platforms and APIs",
    company: "Procter & Gamble (P&G)",
    employment: "Working Student",
    period: "July 2026 — Present",
    logo: "/logos/pg_logo.png",
    summary:
      "Own an internal workflow platform for Net Zero Lighthouse and Zero Waste to Landfill verification, from Python services through Azure infrastructure and operator-facing flows.",
    achievements: [
      "Architected and own an automated Python and TypeScript internal workflow platform for Net Zero Lighthouse (GHG Scope 1 and 2) and Zero Waste to Landfill verification, reducing operational toil by 50%+ and saving 60+ hours per month.",
      "Provisioned and scaled cloud infrastructure on Microsoft Azure (App Services, Cosmos DB, Blob Storage), improving ingestion reliability, secrets handling, and API testability across releases.",
      "Defined quality, RBAC, audit-trail, and compliance checks with engineering and business stakeholders so platform updates ship in a verifiable way.",
      "Wrote Python services and operator-facing flows, and kept technical notes current so the next engineer can run and change the workflow.",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "Azure",
      "Cosmos DB",
      "Blob Storage",
      "RBAC",
    ],
  },
  {
    role: "Python Software Engineer — Services, Agents and Kubernetes",
    company: "Procter & Gamble (P&G)",
    employment: "Working Student",
    period: "July 2025 — June 2026",
    logo: "/logos/pg_logo.png",
    summary:
      "Built real-time manufacturing services, LangGraph agents, and diagnostic interfaces that helped operators investigate unplanned production stops.",
    achievements: [
      "Built a real-time Python event pipeline (Redis Pub/Sub, Docker, Kubernetes) that streamed live telemetry into root-cause workflows and cut unplanned downtime by 35%.",
      "Engineered stateful ReAct AI agents in Python (LangGraph, RAG) with PyTest prompt-regression suites and guardrails before Kubernetes deployment, cutting diagnosis time by 40%.",
      "Developed an LLM release-notes pipeline in Python (GitHub Actions) and standardized PyTest API and integration gates for safer releases.",
      "Added Prometheus, Grafana, structured logging, and health probes across Python (FastAPI) services and Azure Cosmos DB.",
      "Redesigned diagnostic screens in Next.js / React (TypeScript) and checked API contracts across containerized Helm / Kubernetes environments.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "RAG",
      "Kubernetes",
      "Redis",
      "Next.js",
      "Prometheus",
    ],
  },
  {
    role: "Python and Go Software Engineer — APIs and Reliability",
    company: "Careem (Uber Inc.)",
    employment: "Full-time",
    period: "May 2023 — March 2025",
    logo: "/logos/careem_logo.png",
    summary:
      "Built and operated high-throughput services and internal tools for real-time workflows used by millions of daily active users.",
    achievements: [
      "Built and operated high-throughput Python (FastAPI) and Go microservices plus React (TypeScript) tools for real-time workflows used by millions of daily active users.",
      "Raised automated coverage to 85%+ (PyTest and Jest) across unit, API, and integration tests, and made GitLab CI/CD releases more predictable.",
      "Automated Kubernetes (Helm, EKS) and AWS with Terraform and non-root Docker builds, including secrets handling and autoscaling.",
      "Ran production observability with OpenTelemetry, Prometheus, Grafana, and CloudWatch, and used SQL (PostgreSQL) checks while cutting p99 latency from 350ms to under 100ms.",
      "Shipped a Python semantic triage pipeline (PyTorch embeddings, FAISS) with evaluation gates at 80%+ accuracy, reducing manual review effort by 70%.",
    ],
    technologies: [
      "Python",
      "Go",
      "FastAPI",
      "React",
      "AWS",
      "Kubernetes",
      "PostgreSQL",
      "FAISS",
      "Terraform",
    ],
  },
  {
    role: "Python Software Engineer — APIs, React and Linux",
    company: "Al-Nafi",
    employment: "Full-time",
    period: "September 2022 — April 2023",
    logo: "/logos/alnafi_logo.png",
    summary:
      "Developed modular APIs and React flows for an e-learning platform, with Docker, Linux, and automated tests around the release path.",
    achievements: [
      "Developed modular Python (FastAPI / Django) APIs and React / TypeScript flows in non-root Docker containers on Linux, holding 99.9% uptime across 100,000+ sessions.",
      "Built Python and Bash automation plus PyTest / SQL (PostgreSQL) CI suites, cutting manual maintenance overhead by 80%.",
      "Documented API contracts and test plans so later changes could be checked without rediscovering the service behavior.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Django",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Linux",
    ],
  },
];

export const projects = [
  {
    title: "Reeply.ai",
    subtitle: "Multi-agent RAG platform and evaluation harness",
    description:
      "A production Python and LangGraph platform with a Next.js interface for retrieval-augmented answers, workflow automation, and measurable evaluation before each release.",
    points: [
      "Built a production Python (FastAPI) and LangGraph multi-agent RAG platform with a Next.js / React (TypeScript) UI for 50+ active users, deployed with Docker and GitHub Actions.",
      "Added an LLM evaluation harness (PyTest, Playwright, OpenTelemetry) that raised retrieval accuracy to 94%+ and cut inference cost by 40%.",
      "Implemented PostgreSQL / pgvector retrieval, tracing, and retry loops so agent answers stay measurable before each release.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "Docker",
    ],
    live: "https://reeply.ai",
    featured: true,
    category: "Applied AI",
  },
  {
    title: "VACUUMSCHMELZE thesis",
    subtitle: "Machine learning for defect detection on deflectometry data",
    description:
      "Joint thesis with VACUUMSCHMELZE on surface inspection of specular and amorphous materials, using multiple illumination channels and neural networks for segmentation and classification.",
    points: [
      "Working with VACUUMSCHMELZE on surface inspection where threshold-based image processing is not reliable enough for reflective materials.",
      "Using deflectometry with multiple illumination channels, including local curvature and intensity modulation, to capture geometric and photometric information.",
      "Training U-Net and multi-modal fusion models in Python (PyTorch, fast.ai) with physicists and engineers. Supervisors: Anahita Farhang and Prof. Dr. Jörg Schäfer, Frankfurt UAS.",
    ],
    tech: ["Python", "PyTorch", "fast.ai", "U-Net", "Computer Vision"],
    featured: true,
    category: "Research",
  },
  {
    title: "Raft consensus store",
    subtitle: "Fault-tolerant distributed key-value store in Go",
    description:
      "A from-scratch Raft implementation covering leader election, log replication, snapshotting, and crash recovery for a linearizable replicated store.",
    points: [
      "Built a fault-tolerant distributed consensus and linearizable key-value store from scratch in Go, including leader election, write-ahead log replication, snapshotting, and crash recovery.",
      "Tested concurrency, network partitions, and split-brain failover so replicated nodes keep one agreed log.",
      "Used Go tests to replay a partitioned cluster and confirm the surviving majority still commits writes.",
    ],
    tech: ["Go", "Raft", "Distributed Systems", "Concurrency"],
    category: "Distributed Systems",
  },
  {
    title: "Mishvar.com",
    subtitle: "Java ride-hailing platform",
    description:
      "Core backend services for a Java ride-hailing platform handling 100K+ daily requests, with Hibernate, PostgreSQL, and Dockerized REST APIs.",
    points: [
      "Built core backend services for Mishvar.com, a Java (Spring Boot) ride-hailing platform handling 100K+ daily requests, with Hibernate and PostgreSQL.",
      "Designed domain models, indexed relational schemas, and REST endpoints, then containerized the services with Docker and covered them with JUnit.",
      "Used spatial queries and concurrent request handling so dispatch stayed responsive under daily traffic.",
    ],
    tech: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "Docker", "JUnit"],
    live: "https://mishvar.com/",
    category: "Backend",
  },
  {
    title: "Akru",
    subtitle: "React Native iOS app for video, messaging, and community",
    description:
      "A React Native iOS hybrid app with one shared TypeScript codebase for live video, messaging, and community flows.",
    points: [
      "Built Akru, a React Native iOS hybrid app for real-time video, messaging, and community, with one shared TypeScript codebase for the iOS client.",
      "Owned navigation, session state, and the screens people use to join live video and message inside the same app.",
      "Connected the client to backend APIs and checked the main user flows before each ship.",
    ],
    tech: ["React Native", "TypeScript", "iOS", "Real-time video"],
    live: "https://akcru.com",
    category: "Mobile",
  },
  {
    title: "Air Quality Monitoring System",
    subtitle: "Embedded C/C++ telemetry on Zephyr RTOS",
    description:
      "Real-time multi-sensor firmware on a Nordic nRF board, with I2C/UART sensor interfaces and Python protocol tests.",
    points: [
      "Developed real-time Embedded C/C++ firmware on Zephyr RTOS (Nordic nRF ARM Cortex-M) interfacing with multi-gas and particulate sensors over I2C and UART.",
      "Used a CMake / ARM GCC cross-compilation workflow on Ubuntu Linux with separate Debug and optimized Release build targets.",
      "Built automated Python regression and protocol test harnesses to validate telemetry framing and document hardware-software interfaces.",
    ],
    tech: ["C/C++", "Zephyr RTOS", "CMake", "Python", "Linux"],
    category: "Embedded",
  },
];

export const skillGroups = [
  {
    title: "Languages and application code",
    items: [
      "Python",
      "TypeScript",
      "Go",
      "Java",
      "SQL",
      "C/C++",
      "React",
      "Next.js",
      "FastAPI",
      "Django",
    ],
  },
  {
    title: "Applied AI and machine learning",
    items: [
      "LangGraph",
      "LangChain",
      "RAG",
      "LLM evaluation",
      "PyTorch",
      "FAISS",
      "pgvector",
      "Embeddings",
    ],
  },
  {
    title: "Data and storage",
    items: [
      "PostgreSQL",
      "Redis",
      "Azure Cosmos DB",
      "Schema design",
      "Query tuning",
    ],
  },
  {
    title: "Cloud, platform, and delivery",
    items: [
      "Docker",
      "Kubernetes",
      "Helm",
      "AWS",
      "Azure",
      "Terraform",
      "GitHub Actions",
      "GitLab CI",
      "Linux",
    ],
  },
  {
    title: "Quality and operations",
    items: [
      "PyTest",
      "Jest",
      "JUnit",
      "Playwright",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "API contracts",
      "Technical documentation",
    ],
  },
];

export const education = [
  {
    school: "Frankfurt University of Applied Sciences",
    degree: "M.Sc. in High Integrity Systems (Computer Science)",
    period: "April 2025 — 2026",
    detail: "Grade 1.7 / 5.0 · Deutschlandstipendium (Top 10%)",
    coursework:
      "Software Engineering, Distributed Systems, Automated Testing, High-Integrity Architecture",
  },
  {
    school: "Lahore University of Management Sciences (LUMS)",
    degree: "B.S. in Computer Science",
    period: "September 2019 — June 2023",
    detail: "German grade 1.3 / 5.0 · Dean's Honor List (Top 5%) · CGPA 3.8 / 4.0",
    coursework:
      "Software Engineering, Database Systems, Operating Systems, Algorithms, Computer Networks",
  },
];

export const honors = [
  {
    title: "Deutschlandstipendium",
    detail:
      "Two-year national merit scholarship from Frankfurt University of Applied Sciences for academic excellence and engineering impact (Top 10%).",
  },
  {
    title: "LUMS Dean's Honor List",
    detail:
      "Graduated in the top 5% of the B.S. Computer Science cohort (CGPA 3.8 / 4.0, German grade 1.3 / 5.0).",
  },
];

export const publication = {
  title:
    "Unravelling the Implications of Effort Allocation in Gig Economy: A Study of Driver Relocation in Food Delivery",
  venue: "SSRN · December 2023",
  authors:
    "Srishti Arora, Vivek Choudhary, Sameer Hasija, Ivan Gorban, Selim Turki, Ahmed Shekhani",
  affiliations: "INSEAD, Nanyang Business School, Careem",
  href: "https://papers.ssrn.com/sol3/papers.cfm?abstractid=4679321",
};

export const testimonials = [
  {
    content:
      "I have worked with Shekhani over the past year, and he is one of the most talented and hardworking people I have ever had the chance to work with. You could give him any problem, and he would find a way to crack it. He has developed strong expertise in machine learning applications, especially in customer growth-related areas, and beyond that, he is a true multiplier for any team he joins.",
    author: "Ceren Gokoglu",
    role: "Head of AI Acceleration Office",
    company: "Careem",
  },
  {
    content:
      "For the last year, Ahmed provided great support building our growth engine. He was proactively picking up tasks connecting data science and business knowledge. Until his last day, he was pushing for testing different models to estimate customer churn. It was great to see how he built the business and tech knowledge during the journey.",
    author: "Hani Almousli",
    role: "Director Data Science",
    company: "Careem",
  },
  {
    content:
      "I worked with Ahmed as part of the AI Acceleration Office at Careem where his contributions have had a great impact on the initiatives he has directly worked on as well as wider deliveries of the team. Ahmed is proactive, knowledgeable and has the right set of skills in AI, ML and engineering to solve problems and implement solutions. He collaborated well with the team and was always keen on learning and contributing.",
    author: "Vinit Jadhav",
    role: "Senior Manager - Data Science",
    company: "Careem",
  },
  {
    content:
      "Ahmed is beyond talented out of all the developers I've worked with on Fiverr. His ability to understand complex requirements and deliver high-quality solutions on time is exceptional. Not only is he technically gifted, but his professionalism and communication skills make working with him an absolute pleasure. He took ownership of the project from day one and showed great dedication in every aspect of the development process.",
    author: "Anthoni Styve",
    role: "CEO & Co-Founder",
    company: "Akcru",
  },
];

export const certifications = [
  {
    title: "NVIDIA Fundamentals of Deep Learning",
    provider: "NVIDIA",
    issued: "March 2022",
    preview: "/certificates/nvidia-fundamentals-deep-learning.png",
  },
  {
    title: "IELTS Academic, Band 7.5",
    provider: "Cambridge English",
    issued: "September 2024",
    preview: "/certificates/ielts-7-5.png",
  },
];
