
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import ExperienceCard from "./ExperienceCard";
import "./experience-styles.css";

import mega from "../../assets/Experience/mega.jpeg";
import megalor from "../../assets/Experience/megamindalor.png";
import megacertificate from "../../assets/Experience/megamindscertificate.png";

function Experience() {
  return (
    <div className="experience-section">
      <Particle />

      <Container fluid className="relative z-10 py-5 px-3">
        <Row className="justify-content-center">
          <Col md={10} className="text-center">
            <h1 className="text-4xl font-bold text-white mb-3">
              My <span className="purple">Experience</span>
            </h1>

            <p className="text-gray-300 mb-5 text-lg">
              My professional journey as a Full Stack Developer.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center g-3">
          <Col xs={12} md={10}>
            <ExperienceCard
              role="Full Stack Developer Intern"
              company="Megamind IT Services"
              logo={mega}
              duration="August 2025 - March 2026"
              points={[
                "Developed and maintained responsive websites using modern web technologies.",
                "Built reusable and responsive frontend components using React.js, JavaScript, and Tailwind CSS.",
                "Integrated REST APIs and collaborated on backend functionality to deliver smooth user experiences.",
                "Worked on debugging, performance improvements, and website responsiveness across different devices."
              ]}
              images={[megalor, megacertificate]}
              modalImages={[megalor, megacertificate]}
              description={`**Full Stack Developer Intern — Megamind IT Services**

I worked as a **Full stack Developer Intern** at Megamind IT Services from August 2025 to March 2026 in a remote role.

During my internship, I worked on developing and maintaining responsive websites for clients across **India, the USA, and the UK**.

**Key Responsibilities**

- Developed responsive and user-friendly web interfaces using React.js, JavaScript, and modern frontend technologies.
- Created reusable components to maintain consistency and improve code organization.
- Integrated REST APIs to connect frontend applications with backend services.
- Worked on debugging, fixing issues, and improving website responsiveness across different screen sizes.
- Integrated a Retrieval-Augmented Generation (RAG) chatbot into an education platform using LLM APIs and vector embeddings, enabling students to receive context-aware answers from the platform's learning content

**Technical Skills**

React.js, JavaScript, Node.js,MongoDB, Express.Js, LLM, Tailwind CSS, REST APIs, Git, and GitHub.

**Overall Experience**

This internship helped me strengthen my full-stack development skills, understand real-world project workflows, and gain practical experience working with clients and development teams remotely.`}
              projects={[
  {
    name: "Nutramite – E-commerce Shopping Platform",
    desc: "Worked on an e-commerce platform for purchasing products such as muesli, grains, and nutritional supplements. My primary contribution was payment gateway integration, implementing payment processing and handling payment responses to ensure a smooth and secure checkout experience."
  },
  {
    name: "PlacedIn – EdTech & Learning Platform",
    desc: "Contributed to a full-stack learning platform using React.js, Node.js, Express.js, and MongoDB. Worked on course management, student enrollment, authentication, API integration, and other platform features to improve the learning experience."
  }
]}
              companyWebsite="https://megamindsit.in/"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Experience;
