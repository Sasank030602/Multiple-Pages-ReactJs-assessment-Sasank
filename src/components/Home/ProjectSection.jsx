import React, { useState } from "react";
import "../../App.css";

function ProjectSection() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index === 3) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  };

  const prevSlide = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="project-section">
      <div className="container-fluid px-lg-5 px-4">
        <div className="rowss align-items-end mb-5">
          <div className="col-lg-8">
            <h6 className="section-subtitle">Latest Project</h6>

            <h2 className="section-title">
              Let’s Looks Our Global <br />
              Projects
            </h2>
          </div>

          <div className="col-lg-4">
            <div className="arrow-wrapper">
              <button className="arrow-btn" onClick={prevSlide}>
                <i className="bi bi-arrow-left"></i>
              </button>

              <button className="arrow-btn" onClick={nextSlide}>
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="slider-container">
          <div
            className="slider-track"
            style={{ transform: `translateX(-${index * 33.33}%)` }}
          >
            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (11).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (12).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (13).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (11).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (12).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="slide col-lg-4 col-md-6">
              <div className="project-card">
                <img
                  src="./src/assets/itco.vercel.app-image (13).png"
                  alt="Project"
                />
                <div className="project-overlay">
                  <div>
                    <h4>Project Development</h4>
                    <p>IT Management</p>
                  </div>
                  <a href="#" className="project-link">
                    <i className="bi bi-arrow-up-right arrow-icon"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;
