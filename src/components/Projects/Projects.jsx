
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import assistant from "../../assets/Projects/Rag Project.png";
import ExamPlatform from "../../assets/Projects/ExamPlatform.png";
import Semantic from "../../assets/Projects/SemanticCache.png";
import studyNotion from "../../assets/Projects/studyNotion.png";
import House from "../../assets/Projects/HousePrice.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>

        <p style={{ color: "white" }}>
          Here are some projects I have worked on using Full Stack
          Development, AI, Machine Learning, and Generative AI.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          {/* SemanticCache */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Semantic}
              isBlog={false}
              title="SemanticCache – Intelligent Semantic Caching Engine"
              description="Developed a semantic caching engine using FastAPI, FAISS, Sentence Transformers, and SQLite to identify semantically similar queries and reuse cached LLM responses. Integrated Groq APIs and implemented similarity-based retrieval, cache expiration, and performance analytics. Built a React dashboard to monitor cache hits, misses, latency, and performance."
              ghLink="https://github.com/nitishrajak18/SemanticCache"
              demoLink=""
            />
          </Col>

          {/* RAG Analyzer */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={assistant}
              isBlog={false}
              title="Multi-Source RAG Analyzer"
              description="Built a Retrieval-Augmented Generation application that allows users to upload and analyze multiple PDF documents. Implemented document processing, text chunking, Hugging Face embeddings, FAISS vector search, and LangChain-based retrieval. Added source citations, relevance scoring, and interactive visualizations to improve document analysis."
              ghLink="https://github.com/nitishrajak18/RAG-Analyzer-LangChain"
              demoLink=""
            />
          </Col>

          {/* StudyNotion */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={studyNotion}
              isBlog={false}
              title="StudyNotion – EdTech Platform"
              description="Developed a full-stack EdTech platform using the MERN stack, enabling students to explore courses, enroll in learning programs, and manage their learning journey. Implemented authentication, course management, backend APIs, and payment-related functionality."
              ghLink="https://github.com/nitishrajak18/StudyNotion"
              demoLink=""
            />
          </Col>

          {/* Examination Platform */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ExamPlatform}
              isBlog={false}
              title="Online Examination & Proctoring Platform"
              description="Worked on an online examination platform with automated proctoring features. Integrated face detection using face-api.js to monitor candidates during exams, detect violations, and trigger automatic submission when violation limits are reached. Implemented video recording and Cloudinary-based chunk uploads."
              ghLink="https://github.com/nitishrajak18/Ai-Secure-Exam-Platform"
              demoLink=" https://ai-secure-exam-platform.vercel.app"
            />
          </Col>

          {/* House Price Prediction */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={House}
              isBlog={false}
              title="House Price Prediction"
              description="Developed a machine learning project to predict house prices using housing data. Worked on data preprocessing, exploratory data analysis, feature engineering, and regression techniques to understand the factors affecting property prices and generate predictions."
              ghLink="https://github.com/nitishrajak18/House-Price-Prediction"
              demoLink=""
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
