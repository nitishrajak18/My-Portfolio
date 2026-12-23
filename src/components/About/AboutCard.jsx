
import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello everyone, I am{" "}
            <span className="purple">Nitish Rajak</span>
            {" "}from <span className="purple">India.</span>

            <br />

            I am pursuing my B.Tech in Computer Science and Engineering
            at IIIT Bhubaneswar. I am passionate about Full Stack
            Development, Generative AI and building real-world
            applications.

            <br />
            <br />

            I enjoy working with technologies like MERN Stack, Python,
            FastAPI, LangChain, LangGraph and Machine Learning. I also love
            solving challenging DSA problems and continuously
            exploring new technologies.

            <br />
            <br />

            Beyond coding, I enjoy playing cricket, exploring new
            places and learning new things.
          </p>

          <p style={{ color: "rgb(155 126 172)" }}>
            Here's a bit more about me
          </p>

          <ul className="about-activity-list">
            <li className="about-activity">
              🏏 Cricket enthusiast and team captain
            </li>

            <li className="about-activity">
              💻 Solved 450+ DSA problems
            </li>

            <li className="about-activity">
              🚀 Interested in building AI-powered applications
            </li>

            <li className="about-activity">
              🌍 Love exploring new places and technologies
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Keep learning, keep building!"
          </p>

          <footer className="blockquote-footer">
            Nitin
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
