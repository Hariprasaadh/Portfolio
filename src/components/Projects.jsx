// Projects.jsx
import React, { memo, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import cropcore from "../assets/img/Banner.jpg";
import deepretrieve from "../assets/img/deepretrieve.jpg";
import glucozap from "../assets/img/glucozap.png";
import conversi from "../assets/img/conversi.png";
import gorouteride from "../assets/img/gorouteride.jpg";
import career from "../assets/img/careertrack.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

// Static project data - extracted outside component
const PROJECTS_DATA = [
  {
    title: "DeepRetrieve",
    description: "A multimodal agentic RAG platform that enables intelligent querying of complex PDF documents using OCR, image captioning, hybrid retrieval, and MCP-powered tool orchestration, while reducing vector storage requirements by 60% through binary-quantized embeddings.",
    imgUrl: deepretrieve,
    githubLink: "https://github.com/Hariprasaadh/DeepRetrieve",
    demoLink: "https://deep-retrieve.vercel.app/",
    tags: ["Agentic RAG", "Multimodal AI", "MCP", "Qdrant"]
  },
  {
    title: "GoRouteRide",
    description: "A distributed ride-sharing application built using Go microservices, implementing event-driven architecture with RabbitMQ, gRPC service communication, real-time location tracking via WebSockets, and scalable trip orchestration.",
    imgUrl: gorouteride,
    githubLink: "https://github.com/Hariprasaadh/GoRouteRide",
    demoLink: "",
    tags: ["Go", "gRPC", "RabbitMQ", "React", "Microservices"]
  },
  {
    title: "Conversi AI – WhatsApp Agent",
    description: "A stateful WhatsApp AI companion built with LangGraph that remembers users using Qdrant vector memory and routes messages between text, image, and voice responses using Groq LLMs.",
    imgUrl: conversi,
    githubLink: "https://github.com/Hariprasaadh/Whatsapp-Agent",
    demoLink: "",
    tags: ["LangGraph", "FastAPI", "Qdrant", "Groq", "LLMs", "WhatsApp API"]
  },
  {
    title: "Crop Core Tech",
    description: "An AI-driven platform revolutionizing modern agriculture.",
    imgUrl: cropcore,
    githubLink: "https://github.com/Hariprasaadh/Crop-Core_Tech",
    demoLink: "https://devfolio.co/projects/crop-core-tech-5028",
    tags: ["React Native", "FastAPI", "YOLOv8", "Tensorflow"]
  },
];

export const Projects = memo(() => {
  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility partialVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2>
                  <p>
                    With expertise in AI/ML, and computer vision, I have worked on a diverse
                    range of projects, demonstrating my ability to solve real-world problems
                    through innovative and effective solutions.
                  </p>

                  <Row className="g-4">
                    {PROJECTS_DATA.map((project, index) => (
                      <Col key={project.title} xs={12} md={6}>
                        <ProjectCard
                          {...project}
                          index={index}
                          isVisible={isVisible}
                        />
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    </section>
  );
});

Projects.displayName = 'Projects';