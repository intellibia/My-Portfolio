import { ResumeData } from '../types';

export const resumeData: ResumeData = {
  fullName: "Chinonso Uche Ugwonna",
  title: "Senior Software & AI Engineer | Technical Co-Founder",
  summary: "Versatile senior engineer with 15+ years of hands-on software development experience, spanning full-stack web, mobile, AI/ML integration, geospatial systems, and cloud infrastructure. Founder and lead architect across multiple production ventures targeting African and global markets. Deep expertise in building scalable APIs, LLM-powered products, real-time data pipelines, and computer-vision systems.",
  contact: {
    email: "chinonsougwonna@gmail.com",
    location: "Remote · Nigeria (WAT)",
    education: "B.Sc. CS · University of the People (In Progress, 2026 - Present)",
    availability: "Open to Remote Roles"
  },
  skills: {
    "Backend": ["Laravel (PHP)", "FastAPI", "Python", "REST APIs", "WebSockets", "Redis", "Queues"],
    "Frontend / Mobile": ["Next.js", "React", "Flutter", "Tailwind CSS", "HTML/CSS"],
    "AI / ML": ["LLM Integration (Groq, Gemini)", "YOLO", "Demucs", "Chromaprint", "Qdrant (vector DB)", "Neural Audio Fingerprinting"],
    "Data & Storage": ["TimescaleDB", "PostGIS", "PostgreSQL", "MySQL", "Redis", "Cloudflare R2"],
    "DevOps & Cloud": ["Docker", "Oracle Cloud (Always Free)", "Cloudflare", "CI/CD", "Linux server admin"],
    "Geospatial & IoT": ["CesiumJS", "PostGIS", "ROS2", "Passive Radar concepts", "Real-time streams"],
    "Protocols & Infra": ["ROS2", "Redis Streams", "WebSockets", "Webhook architecture", "WhatsApp Business API"],
    "Payments & Fintech": ["Paystack", "Flutterwave", "Yellow Card (USDC/stablecoin)", "Stellar", "Base L2"],
    "Languages": ["PHP", "Python", "JavaScript/TypeScript", "Dart", "SQL", "Bash"]
  },
  experience: [
    {
      role: "Co-Founder & Lead Engineer",
      company: "SongTella",
      period: "2023 – Present",
      highlights: [
        "Architected the Rights Cloud — a music rights management and infringement detection platform targeting African creators, using a four-layer audio fingerprinting stack: Chromaprint, Demucs (source separation), Neural Audio Fingerprinting, and Qdrant vector similarity search.",
        "Designed and built the full backend API in FastAPI with TimescaleDB for time-series royalty analytics and PostGIS for rights territory mapping.",
        "Integrated Groq and Gemini LLMs to power AI-driven music metadata enrichment, artist manager workflows, and marketing automation features.",
        "Built four interactive frontend prototypes (Bio Link Builder, Social Media Manager, Marketing Manager, AI Manager) using Next.js and Tailwind CSS.",
        "Deployed entire infrastructure on Oracle Cloud Always Free tier with Cloudflare R2 for asset storage, achieving zero hosting cost at MVP stage."
      ]
    },
    {
      role: "Founder & Architect",
      company: "EscrowFada",
      period: "2024 – Present",
      highlights: [
        "Designed a West African peer-to-peer and B2B escrow platform from the ground up; produced full PRD, system architecture, and 20 transactional email templates.",
        "Architected a WhatsApp bot channel as a zero-friction adapter over existing REST API logic, enabling feature parity across web and messaging surfaces.",
        "Evaluated Yellow Card Collections/Disbursements API with USDC as an internal settlement rail to bypass Paystack T+1 settlement delays.",
        "Implemented dual payment abstraction supporting Paystack and Flutterwave with automatic failover."
      ]
    },
    {
      role: "Founder & Systems Architect",
      company: "Onyoko Technologies Ltd. (Onyoko OS)",
      period: "2023 – Present",
      highlights: [
        "Built a defense-grade maritime situational awareness platform inspired by Palantir Lattice OS, targeting Gulf of Guinea security markets.",
        "Developed the God Eye platform scaffold using CesiumJS (3D geospatial rendering), FastAPI, TimescaleDB/PostGIS, and Redis Streams for real-time vessel tracking.",
        "Authored an investor-grade PRD covering threat detection, track management, sensor fusion concepts, and West African maritime use cases.",
        "Integrated YOLO-based computer vision pipelines for object detection in maritime surveillance feeds."
      ]
    },
    {
      role: "Software Engineer",
      company: "Intellibia Limited",
      period: "2020 – 2023",
      highlights: [
        "Delivered full-stack solutions in Laravel and Vue/React for enterprise clients across Nigeria.",
        "Led API design, database architecture, and deployment pipelines for SaaS products.",
        "Implemented payment gateway integrations (Paystack, Flutterwave) and KYC/identity verification flows."
      ]
    },
    {
      role: "Senior Freelance Engineer",
      company: "Independent / Various Clients",
      period: "2010 – 2020",
      highlights: [
        "15+ years of client work spanning e-commerce, fintech, CMS, and mobile applications across African and international markets.",
        "Stack evolved from PHP/MySQL to modern Laravel, Python, Flutter, and cloud-native architectures.",
        "Delivered projects in bot trading strategy systems (crypto/forex), geospatial dashboards, and offline-first mobile apps."
      ]
    }
  ],
  projects: [
    {
      name: "Rights Cloud",
      description: "Layered audio fingerprinting + rights management SaaS for African music creators.",
      stack: ["FastAPI", "Chromaprint", "Demucs", "Qdrant", "TimescaleDB", "PostGIS"],
      details: [
        "Four-layer audio fingerprinting stack for infringement detection.",
        "Source separation using Demucs to analyze individual musical stems.",
        "TimescaleDB backend for fine-grained time-series play analytics.",
        "PostGIS mapping for geographic rights visualization and territory gating."
      ],
      visualType: "audio"
    },
    {
      name: "Onyoko OS / God Eye",
      description: "Maritime situational awareness platform for West African defense operators.",
      stack: ["CesiumJS", "FastAPI", "Redis Streams", "TimescaleDB", "PostGIS", "YOLO"],
      details: [
        "Inspired by Palantir Lattice OS for high-security maritime visualization.",
        "3D geospatial rendering with CesiumJS for global scale navigation and maps.",
        "Real-time vessel tracking using Redis Streams and geofenced alert triggers.",
        "YOLO-based computer vision for automated vessel detection in camera feeds."
      ],
      visualType: "maritime"
    },
    {
      name: "EscrowFada",
      description: "West African escrow & B2B settlement platform with WhatsApp bot channel and USDC stablecoin settlement rail.",
      stack: ["Laravel", "Flutter", "Yellow Card API", "USDC", "WhatsApp Business API"],
      details: [
        "Direct peer-to-peer and B2B escrow contracts built from the ground up.",
        "Zero-friction WhatsApp chatbot channel for making deposits/withdrawals via messaging.",
        "Yellow Card Collections integration using USDC as a settlement rail to achieve near-instant T+0 settlements.",
        "Dual-gateway checkout with automated routing between Paystack and Flutterwave."
      ],
      visualType: "escrow"
    },
    {
      name: "Document Intelligence API",
      description: "Document extraction & classification API targeting Nigerian fintech and West African trade finance; LLM-powered OCR pipeline with structured output.",
      stack: ["Python", "FastAPI", "Gemini API", "Groq", "Tesseract", "Pydantic"],
      details: [
        "Targeted document processing for complex financial bank statements and bills of lading.",
        "Advanced LLM-driven metadata extraction with guaranteed structured schema compliance via Pydantic.",
        "Automatic classification of incoming trade documents to expedite trade finance workflows."
      ],
      visualType: "document"
    }
  ],
  expertise: [
    "African fintech & payments",
    "Music tech & rights management",
    "Maritime / defense intelligence",
    "AI/LLM product development",
    "Audio signal processing",
    "Geospatial & real-time systems",
    "Computer vision (YOLO, Detectron2)",
    "Stablecoin / Web3 settlement rails",
    "Scalable API architecture"
  ],
  lookingFor: "Remote senior/staff engineering or AI engineering roles. Particularly interested in AI-native products, audio/media tech, fintech, geospatial systems, or developer tooling. Open to contract, part-time, or full-time engagements."
};
