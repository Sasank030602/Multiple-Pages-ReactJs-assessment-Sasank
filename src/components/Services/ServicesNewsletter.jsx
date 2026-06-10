import React from 'react';

function ServicesNewsletter() {
  return (
    <div className="services-newsletter-wrapper">      
      <div className="services-newsletter-banner">
        <div className="services-newsletter-inner">
          <h3>Subscribe to Our Newsletter for daily Updates</h3>
          <div className="services-newsletter-form">
            <input type="email" placeholder="Enter Your Email" />
            <button type="button">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesNewsletter;
