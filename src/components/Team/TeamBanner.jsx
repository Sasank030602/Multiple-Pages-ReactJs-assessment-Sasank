import React from "react";
import "../../App.css";

function TeamBanner() {
  return (
    <div className="about-banner">
      <div className="about-banner-content">
        <h1 className="about-title">Team</h1>
        <div className="breadcrumb">
          <span className="breadcrumb-home">Home</span>
          <span className="breadcrumb-arrow">›</span>
          <span className="breadcrumb-active">Team</span>
        </div>
      </div>
    </div>
  );
}

export default TeamBanner;
