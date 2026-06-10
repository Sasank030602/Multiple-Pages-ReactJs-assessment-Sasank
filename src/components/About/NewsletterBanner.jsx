import React from 'react';
import '../../App.css';

function NewsletterBanner() {
  return (
    <div className="newsletter-banner-container">
      <div className="newsletter-banner">
        <div className="newsletter-text">
          <h3>Subscribe to Our Newsletter for<br/>the daily Updates</h3>
        </div>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter Your Email" />
          <button type="button">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default NewsletterBanner;
