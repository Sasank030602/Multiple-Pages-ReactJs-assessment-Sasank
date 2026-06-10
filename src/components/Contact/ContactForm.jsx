import React from "react";
import "../../App.css";

function ContactForm() {
  return (
    <div className="contact-form-section">
      <div className="contact-form-container">
        <div className="contact-left">
          <h2>Get A Quote</h2>
          <form className="quote-form">
            <div className="form-row">
              <input type="text" placeholder="Enter Name" />
              <input type="email" placeholder="Enter Email" />
            </div>
            <div className="form-row">
              <input type="text" placeholder="Enter Subject" />
              <input type="text" placeholder="Enter Phone" />
            </div>
            <textarea placeholder="Enter Message..."></textarea>
            <button type="submit" className="btn-send">Send Message</button>
          </form>
        </div>
        <div className="contact-right">
          <h2>Get In Touch</h2>
          <p className="contact-desc">
            These are the phrases we stay via way of means of in the whole lotwe do.
            Each brand we build, and we create.
          </p>
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="info-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="info-text">
                <h4>Location</h4>
                <p>7 Green Lake Street Crawfordsville, IN 47933</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="info-icon">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div className="info-text">
                <h4>Call Now</h4>
                <p>+1801.234.5678 +1784.386.8687</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="info-icon">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="info-text">
                <h4>Email Us</h4>
                <p>mehedi@company.com</p>
              </div>
            </div>
          </div>
          <div className="social-links">
            <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
      </div>
      
      <div className="newsletter-banner">
        <h3>Subscribe to Our Newsletter for daily Updates</h3>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter Your Email" />
          <button type="button" className="btn-subscribe">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
