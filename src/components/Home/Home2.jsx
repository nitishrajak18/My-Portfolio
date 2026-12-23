
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";

import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";

import { FaLinkedinIn } from "react-icons/fa";

import myImg from "../../assets/avatar.png";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>

            <p className="home-about-body">
              I'm a Computer Science student at IIIT Bhubaneswar,
              passionate about Full Stack Development and Generative AI.

              <br />
              <br />

              I enjoy developing applications and solving real-world
              problems using technologies like

              <i>
                <b className="purple">
                  {" "} C++, JavaScript, React, Node.js, Express.js and Python.
                </b>
              </i>

              <br />
              <br />

              I have a strong foundation in

              <i>
                <b className="purple">
                  {" "} GenAI, RAG, LangChain, LangGraph FastAPI, FAISS and Machine Learning.
                </b>
              </i>

              <br />
              <br />

              I have worked on projects like

              <i>
                <b className="purple">
                  {" "} SemanticCache, RAG Analyzer and MERN Stack applications.
                </b>
              </i>

              <br />
              <br />

              I enjoy learning new technologies, improving my problem-solving
              skills and building impactful products.

              <br />
              <br />

              When I'm not coding, you'll probably find me solving
              DSA problems, exploring new technologies or playing cricket.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img
                src={myImg}
                className="img-fluid"
                alt="Nitin avatar"
              />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>

            <p>
              Feel free to <span className="purple">connect </span>
              with me
            </p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/nitishrajak18"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/nitish-rajak-09a6b4292/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.instagram.com/nitinrajak04/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
