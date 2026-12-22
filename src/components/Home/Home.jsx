
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

import homeLogo from "../../assets/home-main (2).png";

function Home() {
  return (
    <section>
      {/* Main Hero Section */}
      <Container
        fluid
        className="home-section"
        id="home"
        style={{ position: "relative" }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <Particle />
        </div>

        <Container
          className="home-content"
          style={{ position: "relative", zIndex: 1 }}
        >
          <Row>
            {/* Left Side - Introduction */}
            <Col md={7} className="home-header">
              <h1
                style={{ paddingBottom: 15 }}
                className="heading"
              >
                Hi There!
              </h1>

              <h1 className="heading-name">
                I'M <strong className="main-name">NITISH RAJAK</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />

                <div style={{ marginTop: 40 }}>
                  <p
                    style={{
                      fontSize: "1.2em",
                      color: "#bfa2db",
                      marginBottom: 20,
                    }}
                  >
                    Passionate about Full Stack Development, GenAI
                    and building real-world solutions.
                  </p>

                  <p
                    style={{
                      fontSize: "1.1em",
                      color: "#bfa2db",
                      marginBottom: 40,
                    }}
                  >
                    Always eager to learn, collaborate and innovate.
                  </p>

                  <blockquote
                    style={{
                      fontStyle: "italic",
                      color: "#a084ca",
                      borderLeft: "4px solid #bfa2db",
                      paddingLeft: 16,
                      marginBottom: 32,
                    }}
                  >
                    
                     "It always seems impossible until it's done."

                    <br />

                    <span
                      style={{
                        fontSize: "0.95em",
                        color: "#bfa2db",
                      }}
                    >
                      – Nelson Mandela
                    </span>
                  </blockquote>
                </div>
              </div>
            </Col>

            {/* Right Side - Illustration */}
            <Col
              md={5}
              className="d-flex align-items-center justify-content-center"
              style={{ paddingBottom: 20 }}
            >
              <img
                src={homeLogo}
                alt="Home illustration"
                className="img-fluid"
                 style={{
    maxHeight: "450px",
    width: "100%",
    objectFit: "contain",
    background: "transparent"
  }}
              />
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />
    </section>
  );
}

export default Home;
