import React from "react";
import "../../App.css";

function ContactBanner() {
  return (
    <div className="about-banner">
      <div className="about-banner-content">
        <h1 className="about-title">Contact Us</h1>
        <div className="breadcrumb">
          <span className="breadcrumb-home">Home</span>
          <span className="breadcrumb-arrow">›</span>
          <span className="breadcrumb-active">Contact</span>
        </div>
      </div>
    </div>
  );
}

export default ContactBanner;