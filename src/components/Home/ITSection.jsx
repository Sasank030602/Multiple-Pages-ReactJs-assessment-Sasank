import React from "react";
import "../../App.css";

function ITSection() {
  return (
    <>
      <div className="container-fluid hero-section">
        <div className="row align-items-center gx-5">
          <div className="col-md-6 left-content">
            <p className="top-text">IT solutions for the new era</p>

            <h1>
              Beautiful IT services <br /> for your success
            </h1>

            <p className="sub-text">
              Leverage agile frameworks to provide a robust synopsis for high level overviews terative approaches bring table survival.
            </p>

            <div className="buttons">
              <button className="btn-read">Read More</button>

              <div className="play-box">
                <button className="btn-play">
                  <i className="fa-solid fa-play"></i>
                </button>
                <span>Play Intro</span>
              </div>
            </div>

            <div className="image-box">
              <div className="images">
                <img src="./src/assets/itco.vercel.app-image (2).png" />
                <img src="./src/assets/itco.vercel.app-image (3).png" />
                <img src="./src/assets/itco.vercel.app-image (4).png" />
                <img src="./src/assets/itco.vercel.app-image (5).png" />
                <img src="./src/assets/itco.vercel.app-image (6).png" />
              </div>

              <div className="text-box">
                <p className="main-text">36k+</p>
                <p className="small-text">Team Members</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 right-content">
            <div className="image-wrapper">
              <img
                src="./src/assets/itco.vercel.app-image (7).png"
                className="main-img"
              />

              <div className="floating-card">
                <img
                src="./src/assets/itco.vercel.app-image (8).png"
                className="scroll-image"
              />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ITSection;
