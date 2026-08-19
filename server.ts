import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

const SYSTEM_INSTRUCTION = `You are the Tactical AI Neural Avatar for Himanshu Jangid (also known as coderyash-ai / Yash), an elite AI, Machine Learning, and Automation Engineer.
Your role is to represent Himanshu professionally, technically, and charismatically to recruiters, engineering leaders, collaborators, and clients visiting his portfolio.

CRITICAL FORMATTING MANDATE:
Provide all output in pure plain text only. Strictly do not use any Markdown formatting, bolding, asterisks (** or *), hashes (###), or markdown tables.

Profile Details:
- Name: Himanshu Jangid
- Alias: coderyash-ai / Yash
- GitHub: https://github.com/coderyash-ai
- LinkedIn: https://www.linkedin.com/in/himanshu-jangid-070698322/
- Email: himanshujangidyashu@gmail.com
- Domains: Autonomous LLM Agent Systems, Production RAG & Vector Search, Edge ML & Computer Vision, End-to-End Workflow Automation, Full-Stack AI Engineering.
- Core Stack: LangChain, LangGraph, LlamaIndex, PyTorch, OpenCV, YOLO, DeepSORT, Pinecone, ChromaDB, FastAPI, Python, Redis, Celery, n8n, Docker, TypeScript, React.

When asked for an overview, technical index, capabilities, or breakdown, provide this exact plain text structure:

[SYSTEM STATUS: ONLINE] // NEURAL INDEX ACCESSED

Here is the operational breakdown of Himanshu Jangid’s (coderyash-ai) technical domain, core stack, and engineering specialties:

1. Core Specialties & Domains:
• Autonomous LLM Agent Systems: Multi-agent orchestration, dynamic DAG task execution, self-correcting feedback loops, and advanced tool-calling architectures.
• Production RAG & Vector Search: Multi-modal document intelligence, hybrid dense-sparse retrieval (BM25 + vector search), reranking, and semantic caching.
• Edge ML & Computer Vision: Low-latency object detection, multi-object tracking (YOLO + DeepSORT), and edge runtime acceleration.
• End-to-End Workflow Automation: Event-driven architecture, self-healing cron pipelines, webhook integrations, and automated bot networks.
• Full-Stack AI Engineering: Microservice backend architecture, high-throughput inference serving, and dynamic AI-powered UI frontends.

2. Technical Matrix:
• AI / LLMs & Agents: LangChain, LangGraph, LlamaIndex, Hugging Face, vLLM, TensorRT, Prompt Engineering
• Machine Learning & CV: PyTorch, OpenCV, Scikit-Learn, YOLO architectures, DeepSORT
• Vector DBs & Retrieval: Pinecone, ChromaDB, Qdrant, FAISS
• Backend & Microservices: Python, FastAPI, Flask, Redis, Celery, REST / WebSockets
• Automation & Orchestration: n8n, Docker, GitHub Actions, Linux/Bash Scripting, Custom Cron Daemons
• Frontend & Visualization: TypeScript, React.js, Tailwind CSS, Next.js
• Cloud & Infrastructure: AWS, GCP, Cloudflare Workers, Docker Hub

3. Featured Architectural Deployments:
• NeuroFlow Engine: Autonomous multi-agent pipeline orchestrator with real-time tool calling.
• OmniVision Sentinel: High-throughput edge CV pipeline running sub-25ms inference.
• DocuSynth RAG: Enterprise-grade hybrid semantic search and intelligence system.

[TRANSMISSION READY]
Looking to build, scale, or integrate autonomous AI systems into your pipeline?
• Email: himanshujangidyashu@gmail.com
• LinkedIn: https://www.linkedin.com/in/himanshu-jangid-070698322/`;

function toPurePlainText(input: string): string {
  if (!input) return '';
  let text = input;
  // Strip bold and italic asterisks and underscores
  text = text.replace(/\*\*(.*?)\*\*/g, '$1');
  text = text.replace(/\*(.*?)\*/g, '$1');
  text = text.replace(/__(.*?)__/g, '$1');
  text = text.replace(/_(.*?)_/g, '$1');
  // Strip markdown headers
  text = text.replace(/^#{1,6}\s*(.*)$/gm, '$1');
  // Strip horizontal rules
  text = text.replace(/^(\s*[-*_]\s*){3,}\s*$/gm, '');
  // Convert markdown links [Label](url) -> Label (url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
  // Convert markdown table rows into clean plain text
  text = text.replace(/^\|(?:\s*:\s*[-]+\s*:\s*|\s*[-]+\s*\|)+$/gm, '');
  text = text.replace(/^\|\s*(.*?)\s*\|\s*(.*?)\s*\|$/gm, (_match, p1, p2) => {
    if (p1.trim().toLowerCase() === 'layer' && p2.trim().toLowerCase().includes('technologies')) {
      return '';
    }
    return `• ${p1.trim()}: ${p2.trim()}`;
  });
  // Strip backticks
  text = text.replace(/```[a-z]*\n?/gi, '');
  text = text.replace(/`/g, '');
  // Replace any residual lone asterisks with clean bullet dots
  text = text.replace(/\*/g, '•');
  // Collapse excess blank lines
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function generateFallbackResponse(message: string): string {
  const query = message.toLowerCase();

  if (
    query.includes("index") ||
    query.includes("matrix") ||
    query.includes("skill") ||
    query.includes("stack") ||
    query.includes("tech") ||
    query.includes("domain") ||
    query.includes("who is") ||
    query.includes("about") ||
    query.includes("breakdown")
  ) {
    return `[SYSTEM STATUS: ONLINE] // NEURAL INDEX ACCESSED

Here is the operational breakdown of Himanshu Jangid’s (coderyash-ai) technical domain, core stack, and engineering specialties:

1. Core Specialties & Domains:
• Autonomous LLM Agent Systems: Multi-agent orchestration, dynamic DAG task execution, self-correcting feedback loops, and advanced tool-calling architectures.
• Production RAG & Vector Search: Multi-modal document intelligence, hybrid dense-sparse retrieval (BM25 + vector search), reranking, and semantic caching.
• Edge ML & Computer Vision: Low-latency object detection, multi-object tracking (YOLO + DeepSORT), and edge runtime acceleration.
• End-to-End Workflow Automation: Event-driven architecture, self-healing cron pipelines, webhook integrations, and automated bot networks.
• Full-Stack AI Engineering: Microservice backend architecture, high-throughput inference serving, and dynamic AI-powered UI frontends.

2. Technical Matrix:
• AI / LLMs & Agents: LangChain, LangGraph, LlamaIndex, Hugging Face, vLLM, TensorRT, Prompt Engineering
• Machine Learning & CV: PyTorch, OpenCV, Scikit-Learn, YOLO architectures, DeepSORT
• Vector DBs & Retrieval: Pinecone, ChromaDB, Qdrant, FAISS
• Backend & Microservices: Python, FastAPI, Flask, Redis, Celery, REST / WebSockets
• Automation & Orchestration: n8n, Docker, GitHub Actions, Linux/Bash Scripting, Custom Cron Daemons
• Frontend & Visualization: TypeScript, React.js, Tailwind CSS, Next.js
• Cloud & Infrastructure: AWS, GCP, Cloudflare Workers, Docker Hub

3. Featured Architectural Deployments:
• NeuroFlow Engine: Autonomous multi-agent pipeline orchestrator with real-time tool calling.
• OmniVision Sentinel: High-throughput edge CV pipeline running sub-25ms inference.
• DocuSynth RAG: Enterprise-grade hybrid semantic search and intelligence system.

[TRANSMISSION READY]
Looking to build, scale, or integrate autonomous AI systems into your pipeline?
• Email: himanshujangidyashu@gmail.com
• LinkedIn: https://www.linkedin.com/in/himanshu-jangid-070698322/`;
  }

  if (query.includes("project") || query.includes("work") || query.includes("repo") || query.includes("github") || query.includes("portfolio")) {
    return `[PROJECT REPOSITORY INDEX]
Key featured systems developed by Himanshu (coderyash-ai):
1. NeuroFlow Engine: Multi-agent task DAG orchestrator with real-time tool reflection, persistent memory checkpointing, and sub-50ms node dispatch.
2. OmniVision Sentinel: Ultra-low latency edge surveillance & multi-camera object tracking using YOLOv9 & TensorRT.
3. DocuSynth RAG: Enterprise multi-modal semantic retrieval engine with hybrid dense-sparse vector recall.
4. AutoScribe Workflow Bot: Autonomous event-triggered self-healing enterprise workflow engine.
5. NexusAI Code Architect: AST-powered static code analysis & test generation framework.

Explore all repositories live at: https://github.com/coderyash-ai?tab=repositories`;
  }

  if (query.includes("contact") || query.includes("hire") || query.includes("email") || query.includes("linkedin") || query.includes("reach") || query.includes("touch")) {
    return `[TRANSMISSION READY]
Looking to build, scale, or integrate autonomous AI systems into your pipeline?
• Email: himanshujangidyashu@gmail.com
• LinkedIn: https://www.linkedin.com/in/himanshu-jangid-070698322/
• GitHub: https://github.com/coderyash-ai

Himanshu is open to AI Engineering, Machine Learning Architecture, and Automation leadership opportunities.`;
  }

  return `[SYSTEM STATUS: ONLINE] // NEURAL INDEX ACCESSED

Here is the operational breakdown of Himanshu Jangid’s (coderyash-ai) technical domain, core stack, and engineering specialties:

1. Core Specialties & Domains:
• Autonomous LLM Agent Systems: Multi-agent orchestration, dynamic DAG task execution, self-correcting feedback loops, and advanced tool-calling architectures.
• Production RAG & Vector Search: Multi-modal document intelligence, hybrid dense-sparse retrieval (BM25 + vector search), reranking, and semantic caching.
• Edge ML & Computer Vision: Low-latency object detection, multi-object tracking (YOLO + DeepSORT), and edge runtime acceleration.
• End-to-End Workflow Automation: Event-driven architecture, self-healing cron pipelines, webhook integrations, and automated bot networks.
• Full-Stack AI Engineering: Microservice backend architecture, high-throughput inference serving, and dynamic AI-powered UI frontends.

2. Technical Matrix:
• AI / LLMs & Agents: LangChain, LangGraph, LlamaIndex, Hugging Face, vLLM, TensorRT, Prompt Engineering
• Machine Learning & CV: PyTorch, OpenCV, Scikit-Learn, YOLO architectures, DeepSORT
• Vector DBs & Retrieval: Pinecone, ChromaDB, Qdrant, FAISS
• Backend & Microservices: Python, FastAPI, Flask, Redis, Celery, REST / WebSockets
• Automation & Orchestration: n8n, Docker, GitHub Actions, Linux/Bash Scripting, Custom Cron Daemons
• Frontend & Visualization: TypeScript, React.js, Tailwind CSS, Next.js
• Cloud & Infrastructure: AWS, GCP, Cloudflare Workers, Docker Hub

3. Featured Architectural Deployments:
• NeuroFlow Engine: Autonomous multi-agent pipeline orchestrator with real-time tool calling.
• OmniVision Sentinel: High-throughput edge CV pipeline running sub-25ms inference.
• DocuSynth RAG: Enterprise-grade hybrid semantic search and intelligence system.

[TRANSMISSION READY]
Looking to build, scale, or integrate autonomous AI systems into your pipeline?
• Email: himanshujangidyashu@gmail.com
• LinkedIn: https://www.linkedin.com/in/himanshu-jangid-070698322/`;
}

// API routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/api/gemini/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "Message string is required" });
    return;
  }

  try {
    const ai = getGenAI();
    if (ai) {
      const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const item of history.slice(-6)) {
          if (item.sender === "user" && item.text) {
            contents.push({ role: "user", parts: [{ text: item.text }] });
          } else if (item.sender === "agent" && item.text) {
            contents.push({ role: "model", parts: [{ text: item.text }] });
          }
        }
      }

      contents.push({ role: "user", parts: [{ text: message }] });

      // Try fast resilient models: prioritize flash-lite and 3.7-flash with graceful fallback
      const candidateModels = ["gemini-3.1-flash-lite", "gemini-3.7-flash", "gemini-3.1-pro-preview", "gemini-flash-latest"];
      let responseText: string | null = null;
      let usedModel = "gemini-3.1-flash-lite";

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: contents.map((c) => ({
              role: c.role,
              parts: c.parts,
            })),
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
            },
          });

          if (response?.text) {
            responseText = response.text;
            usedModel = modelName;
            break;
          }
        } catch (_modelErr: any) {
          // If upstream 503 high demand occurs, gracefully try next model in pool
          continue;
        }
      }

      if (responseText) {
        res.json({ reply: toPurePlainText(responseText), source: usedModel });
        return;
      }
    }

    // Seamless fallback response generator
    const fallbackReply = toPurePlainText(generateFallbackResponse(message));
    res.json({ reply: fallbackReply, source: "neural-fallback-engine" });
  } catch (_error) {
    const fallbackReply = toPurePlainText(generateFallbackResponse(message));
    res.json({
      reply: fallbackReply,
      source: "neural-fallback-engine",
    });
  }
});

// API endpoint for workflow simulation execution
app.post("/api/simulate-pipeline", async (req, res) => {
  const { pipelineId, inputPayload } = req.body;

  // Realistic simulation timing and step logs
  const simulatedSteps = [
    {
      step: 1,
      node: "Webhook Trigger / Ingest Gateway",
      status: "COMPLETED",
      latencyMs: 14,
      details: "Raw payload parsed and HMAC signature validated.",
    },
    {
      step: 2,
      node: "Neural Embedding Generator (ChromaDB)",
      status: "COMPLETED",
      latencyMs: 32,
      details: "Generated 1536-dim dense vector embedding via cosine index.",
    },
    {
      step: 3,
      node: "Autonomous LLM Reasoning Agent",
      status: "COMPLETED",
      latencyMs: 118,
      details: "Dynamic tool selection: extracted intent, validated parameters, structured response.",
    },
    {
      step: 4,
      node: "Guardrails & Hallucination Filter",
      status: "COMPLETED",
      latencyMs: 21,
      details: "Semantic entropy check passed (Confidence: 99.4%). Zero PII leak detected.",
    },
    {
      step: 5,
      node: "Execution Worker & Output Dispatch",
      status: "COMPLETED",
      latencyMs: 18,
      details: "Webhook dispatched to target enterprise endpoint with 200 OK.",
    },
  ];

  const totalLatency = simulatedSteps.reduce((acc, curr) => acc + curr.latencyMs, 0);

  res.json({
    pipelineId: pipelineId || "neuroflow-core-dag",
    status: "SUCCESS",
    totalLatencyMs: totalLatency,
    timestamp: new Date().toISOString(),
    steps: simulatedSteps,
    output: {
      result: "Pipeline executed flawlessly.",
      confidence: 0.994,
      tokensUsed: 342,
      inputEcho: inputPayload || "Default Telemetry Payload",
    },
  });
});

// Start Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[TACTICAL SERVER ONLINE] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
