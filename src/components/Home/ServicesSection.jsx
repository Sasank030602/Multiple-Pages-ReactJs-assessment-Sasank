import React from "react";
import "../../App.css";

function ServicesSection() {
  return (
    <div className="Services py-5">
      <div className="row gx-5">
        <div className="col-md-6 left-service">
          <p className="green-text">Our Latest Services</p>

          <h1 className="service-title">
            Our clients are the best at IT Management
          </h1>

          <p className="service-desc">
            Our Custom Software Design And Development Teams Can Design, Build,
            Test, And Deliver A Product That Fits Both Your Vision And With
            Market Demand. With Our Support, You Will Find Customers, Build
            Income And Attract New Investors.
          </p>

          <button className="service-btn" href="#">View All Services</button>
        </div>

        <div className="col-md-6 right-service">

          <div className="service-row">
            <div className="icon-box">
              <i className="bi bi-cpu"></i>
            </div>

            <div className="service-content">
              <h2>Software Management</h2>
              <p>Indeed vanity excuse or mr lovers of on.</p>
            </div>

            <div className="arrow">
              <a href="#">
                <i className="bi bi-arrow-up-right arrow-icon"></i>
              </a>
            </div>
          </div>

          <hr />

          <div className="service-row">
            <div className="icon-box">
              <i className="bi bi-bar-chart-line"></i>
            </div>

            <div className="service-content">
              <h2>Data Analysis</h2>
              <p>Indeed vanity excuse or mr lovers of on.</p>
            </div>

            <div className="arrow">
              <a href="#">
                <i className="bi bi-arrow-up-right arrow-icon"></i>
              </a>
            </div>
          </div>

          <hr />

          <div className="service-row">
            <div className="icon-box">
              <i className="bi bi-phone"></i>
            </div>

            <div className="service-content">
              <h2>App Development</h2>
              <p>Indeed vanity excuse or mr lovers of on.</p>
            </div>

            <div className="arrow">
              <a href="#">
                <i className="bi bi-arrow-up-right arrow-icon"></i>
              </a>
            </div>
          </div>

          <hr />

          <div className="service-row">
            <div className="icon-box">
              <i className="bi bi-code-slash"></i>
            </div>

            <div className="service-content">
              <h2>Software Development</h2>
              <p>Indeed vanity excuse or mr lovers of on.</p>
            </div>

            <div className="arrow">
              <a href="#">
                <i className="bi bi-arrow-up-right arrow-icon"></i>
              </a>
            </div>
          </div>

          <hr />
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;
