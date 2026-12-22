
import React, { useState } from "react";
import { Card } from "react-bootstrap";
import ExperienceModal from "./ExperienceModal";

function ExperienceCard({
  role,
  company,
  logo,
  points,
  images,
  description,
  projects,
  modalImages,
  companyWebsite,
  profileLinks,
  duration,
}) {
  const [show, setShow] = useState(false);

  return (
    <>
      <Card
        className="experience-bar text-white"
        onClick={() => setShow(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setShow(true);
          }
        }}
      >
        <div className="experience-bar-left">
          {logo && (
            <div className="experience-logo-wrapper">
              <img
                src={logo}
                alt={`${company} logo`}
                className="experience-bar-logo"
              />
            </div>
          )}

          <div className="experience-content">
            <h5 className="experience-company">{company}</h5>

            <h6 className="purple fw-bold experience-role">
              {role}
            </h6>

            {duration && (
              <p className="experience-duration">{duration}</p>
            )}

            <ul className="experience-points">
              {points?.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>

            <span className="experience-view-more">
              Click to view details →
            </span>
          </div>
        </div>

        {images?.length > 0 && (
          <div className="experience-bar-right">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${company} certificate ${idx + 1}`}
                className="experience-bar-thumb"
              />
            ))}
          </div>
        )}
      </Card>

      <ExperienceModal
        show={show}
        onHide={() => setShow(false)}
        role={role}
        company={company}
        description={description}
        projects={projects}
        images={modalImages}
        companyWebsite={companyWebsite}
        profileLinks={profileLinks}
        duration={duration}
      />
    </>
  );
}

export default ExperienceCard;
