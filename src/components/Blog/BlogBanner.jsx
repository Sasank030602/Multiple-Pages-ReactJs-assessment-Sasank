import React from "react";
import "../../App.css";

function BlogBanner() {
  return (
    <div className="about-banner">
      <div className="about-banner-content">
        <h1 className="about-title">Blog Details</h1>
        <div className="breadcrumb">
          <span className="breadcrumb-home">Home</span>
          <span className="breadcrumb-arrow">›</span>
          <span className="breadcrumb-active">Blog Details</span>
        </div>
      </div>
    </div>
  );
}

export default BlogBanner;