
import React from "react";
import { Col, Row } from "react-bootstrap";

import { FaPython, FaJava, FaDatabase, FaGitAlt, FaAws } from "react-icons/fa";
import { CgCPlusPlus } from "react-icons/cg";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFastapi,
  SiFlask,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiTypescript,
  SiDocker,
  SiPostman,
  SiVite,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
} from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      {/* Programming Languages */}
      <Col xs={4} md={2} className="tech-icons"><CgCPlusPlus /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiJavascript /></Col>
      <Col xs={4} md={2} className="tech-icons"><FaPython /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiMysql /></Col>

      {/* Frontend Development */}
      <Col xs={4} md={2} className="tech-icons"><SiReact /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiHtml5 /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiTailwindcss /></Col>


      {/* Backend Development */}
      <Col xs={4} md={2} className="tech-icons"><SiNodedotjs /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiExpress /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiFastapi /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiFlask /></Col>
      <Col xs={4} md={2} className="tech-icons"><FaDatabase /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiMongodb /></Col>

      {/* AI / ML / GenAI */}
      <Col xs={4} md={2} className="tech-icons">Langchain</Col>
      <Col xs={4} md={2} className="tech-icons"><SiNumpy /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiPandas /></Col>
      <Col xs={4} md={2} className="tech-icons"><SiScikitlearn /></Col>
      <Col xs={4} md={2} className="tech-icons"><span>RAG</span></Col>
      <Col xs={4} md={2} className="tech-icons"><span>LLMs</span></Col>
      <Col xs={4} md={2} className="tech-icons"><span>LangGraph</span></Col>

      {/* Tools / Cloud / DevOps */}
      <Col xs={4} md={2} className="tech-icons"><FaGitAlt /></Col>
    </Row>
  );
}

export default Techstack;
