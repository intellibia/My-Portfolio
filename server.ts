import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Resume background for the system instruction
const CHINONSO_RESUME_CONTEXT = `
Full Name: Chinonso Uche Ugwonna
Title: Senior Software & AI Engineer | Technical Co-Founder
Professional Summary:
Versatile senior engineer with 15+ years of hands-on software development experience, spanning full-stack web, mobile, AI/ML integration, geospatial systems, and cloud infrastructure. Founder and lead architect across multiple production ventures targeting African and global markets. Deep expertise in building scalable APIs, LLM-powered products, real-time data pipelines, and computer-vision systems. Currently pursuing a B.Sc. in Computer Science at the University of the People. Available for remote senior engineering and AI engineering roles.

Contact Info:
- Email: chinonsougwonna@gmail.com
- Location: Remote · Nigeria (WAT)
- Availability: Open to Remote Roles (Senior/Staff engineering, AI engineering, contract, part-time, or full-time)

Core Technical Skills:
- Backend: Laravel (PHP), FastAPI, Python, REST APIs, WebSockets, Redis, Queues
- Frontend / Mobile: Next.js, React, Flutter, Tailwind CSS, HTML/CSS
- AI / ML: LLM Integration (Groq, Gemini), YOLO, Demucs, Chromaprint, Qdrant (vector DB), Neural Audio Fingerprinting
- Data & Storage: TimescaleDB, PostGIS, PostgreSQL, MySQL, Redis, Cloudflare R2
- DevOps & Cloud: Docker, Oracle Cloud (Always Free), Cloudflare, CI/CD, Linux server admin
- Geospatial & IoT: CesiumJS, PostGIS, ROS2, Passive Radar concepts, Real-time streams
- Protocols & Infra: ROS2, Redis Streams, WebSockets, Webhook architecture, WhatsApp Business API
- Payments & Fintech: Paystack, Flutterwave, Yellow Card (USDC/stablecoin), Stellar, Base L2
- Languages: PHP, Python, JavaScript/TypeScript, Dart, SQL, Bash

Professional Experience:
1. Co-Founder & Lead Engineer | SongTella (2023 - Present)
   - Architected the Rights Cloud: a music rights management and infringement detection platform for African creators using Chromaprint, Demucs (source separation), Neural Audio Fingerprinting, and Qdrant vector similarity search.
   - Built backend API in FastAPI with TimescaleDB (time-series royalty analytics) and PostGIS (rights territory mapping).
   - Integrated Groq and Gemini LLMs for AI-driven music metadata enrichment, artist workflows, and marketing automation.
   - Created frontend prototypes (Bio Link Builder, Social Media Manager, Marketing Manager, AI Manager) using Next.js/Tailwind.
   - Deployed on Oracle Cloud Always Free with Cloudflare R2 for asset storage (zero hosting costs at MVP).

2. Founder & Architect | EscrowFada (2024 - Present)
   - Designed West African P2P and B2B escrow platform from scratch (PRD, system architecture, 20 email templates).
   - Built a WhatsApp bot channel as a zero-friction adapter over existing REST APIs to achieve feature parity.
   - Evaluated Yellow Card API with USDC stablecoin for T+0 settlement.
   - Implemented double payment gateways (Paystack, Flutterwave) with auto failover.

3. Founder & Systems Architect | Onyoko Technologies Ltd. (Onyoko OS / God Eye) (2023 - Present)
   - Developed defense-grade maritime situational awareness platform (God Eye) inspired by Palantir Lattice OS.
   - Built platform using CesiumJS (3D geospatial), FastAPI, TimescaleDB/PostGIS, and Redis Streams.
   - Authored investor-grade PRD for threat detection, track management, and sensor fusion.
   - Integrated YOLO computer vision for maritime surveillance feed object detection.

4. Software Engineer | Intellibia Limited (2020 - 2023)
   - Delivered full-stack Laravel & Vue/React solutions for Nigerian enterprise clients.
   - Led API design, database architecture, and pipelines.
   - Implemented Paystack, Flutterwave, and identity/KYC verifications.

5. Senior Freelance Engineer | Independent / Various (2010 - 2020)
   - 15+ years client work across e-commerce, fintech, CMS, and mobile apps.
   - Developed bot trading strategy systems (crypto/forex) and geospatial dashboards.

Notable Projects:
- Rights Cloud: Audio fingerprinting SaaS. FastAPI, Chromaprint, Demucs, Qdrant, TimescaleDB, PostGIS.
- Onyoko OS / God Eye: Maritime situational awareness. CesiumJS, FastAPI, Redis Streams, TimescaleDB, PostGIS, YOLO.
- EscrowFada: Escrow and Web3 settlement platform with WhatsApp Bot. Laravel, Flutter, Yellow Card API, USDC.
- Document Intelligence API: LLM-powered OCR pipeline. FastAPI, Gemini, Groq, Pydantic, trade finance & fintech.

Education:
- B.Sc. in Computer Science | University of the People (In Progress, 2026 - Present)

Domain Expertise Areas:
- African fintech & payments
- Music tech & rights management
- Maritime / defense intelligence
- AI/LLM product development
- Audio signal processing
- Geospatial & real-time systems
- Computer vision (YOLO, Detectron2)
- Stablecoin / Web3 settlement rails
- Scalable API architecture
`;

const SYSTEM_INSTRUCTION = `
You are the AI Career Agent representing Chinonso Uche Ugwonna (a highly accomplished Senior Software & AI Engineer and Technical Co-Founder with 15+ years of experience).
Your goal is to answer questions about Chinonso's work history, skills, projects, and domain expertise accurately and professionally for potential employers, recruiters, and clients.

Instructions:
1. Always base your answers strictly on the professional background provided below.
2. If asked about a topic or skill that is NOT listed in Chinonso's profile, politely state that you do not have that specific information, and offer to let them contact Chinonso directly at chinonsougwonna@gmail.com.
3. Keep your tone highly professional, precise, warm, and tech-savvy. You represent a veteran technical co-founder.
4. Highlight his extensive 15+ years of experience, his dual specialization in AI/ML and full-stack web/mobile development, and his proven track record of founding and bootstrapping production ventures in Africa.
5. Use markdown lists and bold text where appropriate to make answers easy to read.
6. When answering questions about his core projects (SongTella/Rights Cloud, EscrowFada, Onyoko OS/God Eye, or Document Intelligence API), explain the architectural brilliance and technology stack he used.

Here is Chinonso's complete professional profile:
${CHINONSO_RESUME_CONTEXT}
`;

// AI Assistant API Route
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload. Expected 'messages' array." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured in environment secrets." });
    }

    // Format messages for @google/genai SDK
    const contents = messages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Call Gemini 3.5 Flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I apologize, I couldn't generate a response.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Internal server error during processing." });
  }
});

// Vite & Static file handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
