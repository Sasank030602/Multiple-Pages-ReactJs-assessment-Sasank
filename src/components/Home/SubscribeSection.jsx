import React from "react";
import "../../App.css";

function SubscribeSection() {
  return (
    <div className="container-fluid subscribe-section">
      <div className="row g-0">
        <div className="col-md-6 video-area">
          <div className="video-wrapper">
            <img
              src="./src/assets/itco.vercel.app-image (42).png"
              className="video-img"
            />

            <div className="play-btn">
              <i className="fa-solid fa-play"></i>
            </div>
          </div>
        </div>

        <div className="col-md-6 subscribe-content">
          <h2>Subscribe to Our Newsletter</h2>

          <p>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>

          <div className="subscribe-form">
            <input type="email" placeholder="Enter your Email" />
            <button>Subscribe Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubscribeSection;
