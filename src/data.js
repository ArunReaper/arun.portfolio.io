export const profile = {
  name: 'Arun Shinde',
  tagline: 'Forward Deployed Engineer',
  contact: [
    { icon: 'briefcase', label: 'Tata Consultancy Services', brand: 'tcs' },
    { icon: 'mail', label: 'arunshinde239@gmail.com', href: 'mailto:arunshinde239@gmail.com' },
    { icon: 'pin', label: 'Mumbai, India' },
  ],
}

export const about = [
  "I'm a Forward Deployed Engineer who builds enterprise software that solves real-world business problems, and I'm increasingly focused on bringing AI into that equation. Over the past 5+ years I've worked across fintech and enterprise banking, building scalable backend systems with Core Java and Spring Boot, integrating complex third-party services, and turning business requirements into reliable technical solutions.",
  "At Tata Consultancy Services I work onsite with a premier educational and research institution, driving technology transformation through AI-powered software modernisation and intelligent workflow automation, including modernising a nearly 20-year-old legacy application in three weeks with Claude Code. Previously at Oracle, I built core banking modules serving 27M+ internet banking users across payments, deposits, trade finance and loans.",
  "I'm always keen to connect with engineers, AI practitioners and teams working on Applied AI, Forward Deployed Engineering and enterprise software innovation.",
]

export const socials = [
  { name: 'GitHub',   href: 'https://github.com/ArunReaper' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/arun-shinde-dev' },
]

export const education = [
  {
    title: 'B.E. Electronics and Telecommunication Engineering',
    org: 'Dwarkadas J. Sanghvi College of Engineering, Mumbai University',
    date: '2017 – 2020',
    detail: 'CGPA: 9.15/10',
  },
  {
    title: 'Diploma in Industrial Electronics',
    org: 'Bhausaheb Vartak Polytechnic, MSBTE',
    date: '2014 – 2017',
    detail: 'Grade: 90.57%',
  },
]

export const experience = [
  {
    title: 'Forward Deployed Engineer (FDE)',
    org: 'Tata Consultancy Services (TCS) | Mumbai, India',
    date: 'January 2026 – Present',
    bullets: [
      'Working onsite with a premier educational and research institution, driving enterprise technology transformation through AI-powered software modernisation, intelligent workflow automation and scalable application development.',
      'Reduced manual processing time by 60% by designing and implementing an automated workflow management application for a faculty recruitment system on a Flowable-based rule engine.',
      'Modernised a nearly 20-year-old legacy JSP/Servlet application into a Spring Boot and React architecture in 3 weeks using the Claude Code Modernisation Plugin, preserving all business-rule validations, remediating security vulnerabilities and integrating CI/CD pipelines while maintaining full functional parity.',
      'Leveraged AI-driven code analysis to reverse-engineer undocumented business rules, map system dependencies and formulate a structured, phase-wise modernisation strategy.',
      'Collaborated directly with customer stakeholders to understand complex requirements and demonstrate AI capabilities; the AI-driven modernisation initiative gained significant recognition across both organisations.',
    ],
  },
  {
    title: 'Staff Consultant',
    org: 'Oracle | Mumbai, India',
    date: 'September 2022 – December 2025',
    bullets: [
      'Led the design and development of critical banking modules, including payments, deposits, trade finance and loans, using Domain-Driven Design (DDD), supporting 27M+ internet banking users.',
      'Led third-party payment integrations with Visa, Mastercard and NPCI, implementing debit card tokenisation to strengthen transaction security and reduce fraud exposure.',
      'Co-developed an AI-powered API code generation solution leveraging prompt engineering and LLM-assisted development, improving developer productivity by 10–15%.',
      'Contributed to the migration of 150+ merchants to a new merchant payments module, improving payment integration and customer experience.',
      'Supported enterprise banking implementations, technical troubleshooting, UAT and deployment activities within highly regulated customer environments.',
    ],
  },
  {
    title: 'Associate Consultant',
    org: 'Oracle | Mumbai, India',
    date: 'October 2020 – September 2022',
    bullets: [
      'Developed and maintained critical banking modules by implementing new features, fixing defects, and supporting UAT cycles to ensure stable deployments, while also integrating biometric login functionality using OAuth 2.0 and OpenID Connect to enhance authentication security for digital banking users.',
      "Recognised with Oracle's Rising Star Award (2021) for rapid learning ability and strong problem-solving skills.",
    ],
  },
  {
    title: 'Engineer Intern',
    org: 'Smart I Electronics Systems Pvt Ltd | Mumbai, India',
    date: 'June 2019 – August 2019',
    bullets: [
      'Collaborated with the ARM 32-bit RISC processor programming team within the production department.',
      'Enhanced ATM control panel software with security patches and conducted comprehensive testing of ATM panel sensors.',
    ],
  },
]

export const projects = [
  {
    title: 'Agentic Modernisation Workflow Builder',
    github: 'https://github.com/ArunReaper/agentic-modernisation',
    demo: 'https://arunreaper.github.io/arun.portfolio.io/workflow-demo/',
    description:
      'A visual tool that takes legacy JSP/Java applications through modernisation in 13 stages, from intent to deployment plan, with a separate Claude Code agent for each stage. The live demo uses simulated runs.',
    bullets: [
      'Built a drag-and-drop canvas where stages can be added, reordered, skipped and repeated, with custom agents and if/else branches.',
      'Built a workflow engine that starts each agent with a fresh context, passes results on as files and streams progress live to the browser.',
      'Extracts business rules into an Excel sheet for client sign-off and feeds the answers into the modernisation plan.',
      'Designed code generation to run phase by phase, with a saved checkpoint and a named approval between phases.',
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'Express 5', 'React Flow', 'Zustand', 'Vite', 'Claude Code'],
  },
  {
    title: 'AI-Powered Banking Operations Assistant',
    github: 'https://github.com/ArunReaper/ai-banking-operations-assistant',
    description:
      'An agentic AI assistant for banking operations teams that investigates failed or pending transactions through natural-language queries.',
    bullets: [
      'Designed the assistant with Python, LangGraph, LangChain, the OpenAI API, FastAPI and Streamlit.',
      'Built an agentic workflow with tool calling and conditional routing over PostgreSQL and a ChromaDB-based RAG pipeline.',
      'Delivers grounded transaction insights with source references and recommended next steps.',
      'Enforces read-only data access, input validation and responsible-AI guardrails.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'OpenAI API', 'FastAPI', 'Streamlit', 'PostgreSQL', 'ChromaDB', 'RAG'],
  },
  {
    title: 'AI-Powered Legacy Application Modernisation',
    github: 'https://github.com/ArunReaper/Employee_Managment_App/tree/modernization/employee-app',
    description:
      'An AI-assisted code modernisation project leveraging Claude Code\'s modernisation plugin to analyse, understand, and transform a legacy Java EE application built with JSP and Servlets into a modern Spring Boot and React architecture.',
    bullets: [
      'Leveraged Claude Code to analyse legacy codebases and understand existing application architecture and business logic.',
      'Used AI-assisted modernisation workflows to transform legacy JSP and Servlet components into Spring Boot REST APIs and React components.',
      'Accelerated legacy code migration while preserving existing business functionality and application workflows.',
      'Explored AI-driven code analysis, transformation, and modernisation of legacy enterprise applications.',
    ],
    stack: ['Spring Boot', 'Java 21', 'Spring JDBC', 'PostgreSQL', 'React 18', 'Vite', 'React Router 6', 'Vitest', 'Maven'],
  },
]

export const skills = [
  {
    label: 'Languages',
    items: [
      { name: 'Core Java', logo: 'openjdk' },
      { name: 'Python', logo: 'python' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'HTML / CSS' },
    ],
  },
  {
    label: 'Frameworks & Architecture',
    items: [
      { name: 'Spring Boot', logo: 'springboot' },
      { name: 'React' },
      { name: 'Knockout.js' },
      { name: 'FastAPI' },
      { name: 'Streamlit' },
      { name: 'Microservices', logo: 'kubernetes' },
      { name: 'Domain-Driven Design', logo: 'uml' },
    ],
  },
  {
    label: 'AI & Agents',
    items: [
      { name: 'LangGraph' },
      { name: 'LangChain' },
      { name: 'OpenAI API' },
      { name: 'RAG' },
      { name: 'ChromaDB' },
      { name: 'Claude Code' },
    ],
  },
  {
    label: 'Databases & ORM',
    items: [
      { name: 'SQL', logo: 'sqlite' },
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'Oracle DB', logo: 'mysql' },
      { name: 'Hibernate', logo: 'hibernate' },
      { name: 'EclipseLink', logo: 'eclipseide' },
    ],
  },
  {
    label: 'Tools & Platforms',
    items: [
      { name: 'GitHub', logo: 'github' },
      { name: 'GitLab', logo: 'gitlab' },
      { name: 'AWS' },
      { name: 'Docker', logo: 'docker' },
      { name: 'Gradle', logo: 'gradle' },
      { name: 'Maven', logo: 'apachemaven' },
      { name: 'CI/CD', logo: 'jenkins' },
      { name: 'Flowable' },
      { name: 'Drools', logo: 'redhat' },
      { name: 'jBPM', logo: 'camunda' },
      { name: 'Linux / Unix', logo: 'linux' },
    ],
  },
  {
    label: 'Protocols & Standards',
    items: [
      { name: 'REST / SOAP', logo: 'postman' },
      { name: 'XML / XSLT' },
      { name: 'OAuth 2.0', logo: 'openid' },
      { name: 'OpenID Connect', logo: 'openid' },
      { name: 'OpenAPI', logo: 'openapiinitiative' },
    ],
  },
  {
    label: 'Testing & Methodology',
    items: [
      { name: 'JUnit', logo: 'junit5' },
      { name: 'Pytest' },
      { name: 'Mockito', logo: 'testinglibrary' },
      { name: 'JaCoCo', logo: 'codecov' },
      { name: 'SonarQube', logo: 'sonarqube' },
      { name: 'TDD / DDD', logo: 'jest' },
      { name: 'DS & Algorithms' },
      { name: 'Agile / Scrum', logo: 'trello' },
    ],
  },
  {
    label: 'Domain Expertise',
    items: [
      { name: 'BFSI', logo: 'axisbank' },
      { name: 'Core Banking', logo: 'hdfcbank' },
      { name: 'Payments', logo: 'contactlesspayment' },
      { name: 'Fraud Detection & Risk', logo: 'securityscorecard' },
      { name: 'Trade Finance', logo: 'tradingview' },
    ],
  },
]

export const oss = {
  intro: [],
  items: [],
}

export const certifications = [
  {
    id: 'oxford-ai-justice',
    category: 'University of Oxford',
    title: 'AI, Justice, and the Rule of Law — Saïd Business School',
    level: 'Programme',
    date: 'November 2026',
    link: 'https://certify.sbs.ox.ac.uk/268c179a-e877-434f-a6cc-035122db122f',
  },
  {
    id: 'claude-certified-associate',
    category: 'Anthropic',
    title: 'Claude Certified Associate (CCAO-F)',
    level: 'Associate',
    date: 'October 2026',
    link: 'https://www.credly.com/badges/63b5af36-955b-44e0-8a41-e183f7ee09ea',
  },
  {
    id: 'oci-generative-ai',
    category: 'Oracle',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    level: 'Professional',
    date: 'October 2025',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=9DB1763C98AA7514FD8DCFC17074B8E4E9E63684B13F6CB1DC13C1E7D48FE303',
  },
  {
    id: 'oci-ai-foundations',
    category: 'Oracle',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    level: 'Associate',
    date: 'October 2025',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=F87BED9F428E8F8D22DC7C50DA5FF45D4C12FA621C5D9D93B8BE27277FCDE5CF',
  },
  {
    id: 'java-se-8',
    category: 'Oracle',
    title: 'Java SE 8 Programming - Oracle Certified Associate',
    level: 'Associate',
    link: 'https://www.oracle.com/java/technologies/javase/java8-jsp.html',
  },
  {
    id: 'aws-cloud-practitioner',
    category: 'Amazon Web Services',
    title: 'AWS Certified Cloud Practitioner',
    level: 'Foundational',
    link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
]


export const languages = [
  {
    id: 'ielts-academic',
    title: 'IELTS Academic',
    level: 'C1 (Advanced)',
    provider: 'British Council',
    date: 'August 2026',
    testDate: 'August 2026',
  },
  {
    id: 'german',
    title: 'German',
    level: 'Professional Working',
    provider: 'Spoken language proficiency',
  },
]

export const extracurricular = []

export const references = {
  note: 'Available upon request.',
}
