import cropcore from "../assets/img/Banner.webp";
import deepretrieve from "../assets/img/deepretrieve.webp";
import conversi from "../assets/img/conversi.webp";
import gorouteride from "../assets/img/gorouteride.webp";

export const projects = [
  {
    title: "DeepRetrieve",
    description:
      "A multimodal agentic RAG platform that enables intelligent querying of complex PDF documents using OCR, image captioning, hybrid retrieval, and MCP-powered tool orchestration, while reducing vector storage requirements by 60% through binary-quantized embeddings.",
    imgUrl: deepretrieve,
    githubLink: "https://github.com/Hariprasaadh/DeepRetrieve",
    demoLink: "https://deep-retrieve.vercel.app/",
    tags: ["Agentic RAG", "Multimodal AI", "MCP", "Qdrant"],
  },
  {
    title: "GoRouteRide",
    description:
      "A distributed ride-sharing application built using Go microservices, implementing event-driven architecture with RabbitMQ, gRPC service communication, real-time location tracking via WebSockets, and scalable trip orchestration.",
    imgUrl: gorouteride,
    githubLink: "https://github.com/Hariprasaadh/GoRouteRide",
    demoLink: "",
    tags: ["Go", "gRPC", "RabbitMQ", "React", "Microservices"],
  },
  {
    title: "Conversi AI – WhatsApp Agent",
    description:
      "A stateful WhatsApp AI companion built with LangGraph that remembers users using Qdrant vector memory and routes messages between text, image, and voice responses using Groq LLMs.",
    imgUrl: conversi,
    githubLink: "https://github.com/Hariprasaadh/Whatsapp-Agent",
    demoLink: "",
    tags: ["LangGraph", "FastAPI", "Qdrant", "Groq", "LLMs", "WhatsApp API"],
  },
  {
    title: "Crop Core Tech",
    description: "An AI-driven platform revolutionizing modern agriculture.",
    imgUrl: cropcore,
    githubLink: "https://github.com/Hariprasaadh/Crop-Core_Tech",
    demoLink: "https://devfolio.co/projects/crop-core-tech-5028",
    tags: ["React Native", "FastAPI", "YOLOv8", "Tensorflow"],
  },
];
