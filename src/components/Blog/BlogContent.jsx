import React from "react";
import "../../App.css";

function BlogContent() {
  return (
    <div className="blog-details-section">
      <div className="blog-details-container">
        <div className="blog-left-col">
          <div className="blog-post-card">
            <img 
              src="./src/assets/itco.vercel.app-image (42).png" 
              alt="Team working" 
              className="blog-featured-img" 
            />
            
            <div className="blog-meta">
              <span><i className="fa-regular fa-user"></i> Admin</span>
              <span><i className="fa-regular fa-calendar"></i> 12 May 2026</span>
              <span><i className="fa-regular fa-comments"></i> Comments (03)</span>
            </div>

            <h1 className="blog-title">Everything you need to learn about IT Solution for your Company.</h1>
            
            <div className="blog-body">
              <p>With over a decade of experience, we've established ourselves as one of the pioneering agencies in the . Our small, flexible, agile and design-led structures and processes allow us to be highly responsive and innovative. We're made of passionate leaders, strategists, managers, developers, animators designer who work gether under one umbrella. We are a digitally-led, full-service creative agency.</p>
              
              <p>The European languag are member of the same family. Their separate existence is a myth. Europe same science, music, sport, etc, Europe uses the same vocabulary. The languages only differ in their grammar, their samepronunciation and their most common words.</p>
              
              <blockquote>
                <i className="fa-solid fa-quote-left"></i>
                <p>Majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable</p>
              </blockquote>
              
              <p>Everyone realizes why a new common language would be desirable: one could refuse to necessary have uniform translators. To achieve this, it would be necessary to have uniform grammar, pronunciation and more words. If several languages coalesce, the grammar of the resulting language is simple and regular than that of the individual languages. The new common language will be more simple and regular than the existin languages samepronunciation and their most common words.</p>
              
              <h2>Perfect From Beginning to End</h2>
              <p>Transfer details Choose the amount you want to send abroad, select how your receiver wants to get the money, and lastly, how you want to pay. You will always see our fees upfront, the final amount you will pay, and the exact amount your receiver will get.</p>
              
              <ul className="blog-checklist">
                <li><i className="fa-solid fa-square-check"></i> Aliquam Eros Justo, Posuere Loborti Robart That</li>
                <li><i className="fa-solid fa-square-check"></i> Fermentum Ullamcorper Viverra Laoreet</li>
                <li><i className="fa-solid fa-square-check"></i> Lobortis, Viverra Laoreet Augue Attis Hrculies</li>
                <li><i className="fa-solid fa-square-check"></i> Fermentum Ullamcorper Viverra Laoreet</li>
              </ul>
            </div>

            <div className="blog-tag-share">
              <div className="blog-tags">
                <strong>Tag:</strong> <a href="#">#Technology</a> <a href="#">#IT Business</a>
              </div>
              <div className="blog-share">
                <strong>Share:</strong>
                <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
              </div>
            </div>
          </div>

          <div className="blog-author-box">
            <img src="./src/assets/itco.vercel.app-image (67).png" alt="Ronald Richards" className="author-img" />
            <div className="author-info">
              <div className="author-header">
                <div>
                  <h4>Ronald Richards</h4>
                  <span className="author-role">Founder & CEO</span>
                </div>
                <div className="author-social">
                  <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                  <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#"><i className="fa-brands fa-twitter"></i></a>
                  <a href="#"><i className="fa-brands fa-instagram"></i></a>
                </div>
              </div>
              <p>Delicate and specialty items are handled with the utmost care. We have specialized processes for such items to ensure they are cleaned gently and returned to you in pristine condition.</p>
            </div>
          </div>

          <div className="blog-comments-section">
            <h3>Comments (03)</h3>
            
            <div className="comment-item">
              <img src="./src/assets/itco.vercel.app-image.jpg" alt="Brooklyn Simmons" className="comment-avatar" />
              <div className="comment-content">
                <div className="comment-header">
                  <div>
                    <h5>Brooklyn Simmons</h5>
                    <span className="comment-date"><i className="fa-regular fa-calendar"></i> 28 April, 2023</span>
                  </div>
                  <button className="reply-btn">REPLY <i className="fa-solid fa-reply"></i></button>
                </div>
                <p>There are many different types of roofing materials to choose from, including asphalt shingles, Metal roofing, wood shakes, clay tiles, and slate.</p>
              </div>
            </div>

            <div className="comment-item">
              <img src="./src/assets/itco.vercel.app-image (1).jpg" alt="Marvin McKinney" className="comment-avatar" />
              <div className="comment-content">
                <div className="comment-header">
                  <div>
                    <h5>Marvin McKinney</h5>
                    <span className="comment-date"><i className="fa-regular fa-calendar"></i> 20 October, 2023</span>
                  </div>
                  <button className="reply-btn">REPLY <i className="fa-solid fa-reply"></i></button>
                </div>
                <p>Is a statement that highlights the importance of providing high-quality auto repair services.</p>
              </div>
            </div>

            <div className="comment-item">
              <img src="./src/assets/itco.vercel.app-image (1).jpg" alt="Ronald Richards" className="comment-avatar" />
              <div className="comment-content">
                <div className="comment-header">
                  <div>
                    <h5>Ronald Richards</h5>
                    <span className="comment-date"><i className="fa-regular fa-calendar"></i> 06 June, 2023</span>
                  </div>
                  <button className="reply-btn">REPLY <i className="fa-solid fa-reply"></i></button>
                </div>
                <p>There are many different types of roofing materials to choose from, including asphalt shingles, Metal roofing, wood shakes, clay tiles, and slate.</p>
              </div>
            </div>
          </div>

          <div className="blog-add-comment">
            <h3>Add Your Comment</h3>
            <p>Get in touch with us to see how we can help you with your project</p>
            <form className="comment-form">
              <div className="form-row">
                <input type="text" placeholder="Enter Name" />
                <input type="email" placeholder="Enter Email" />
              </div>
              <div className="textarea-wrapper">
                <textarea placeholder="Enter Message..."></textarea>
                <i className="fa-solid fa-pen textarea-icon"></i>
              </div>
              <button type="submit" className="btn-submit-comment">Submit Now</button>
            </form>
          </div>

        </div>

        <div className="blog-right-col">
          <div className="sidebar-widget search-widget">
            <h3>Search</h3>
            <div className="search-box">
              <input type="text" placeholder="Search..." />
              <button><i className="fa-solid fa-magnifying-glass"></i></button>
            </div>
          </div>

          <div className="sidebar-widget categories-widget">
            <h3>Categories</h3>
            <ul>
              <li><a href="#">Content Management <i className="fa-solid fa-arrow-right"></i></a></li>
              <li><a href="#">Information Security <i className="fa-solid fa-arrow-right"></i></a></li>
              <li><a href="#">Software Development <i className="fa-solid fa-arrow-right"></i></a></li>
              <li><a href="#">Web Analysis <i className="fa-solid fa-arrow-right"></i></a></li>
              <li><a href="#">Digital Marketing <i className="fa-solid fa-arrow-right"></i></a></li>
              <li><a href="#">Tech Support Pro <i className="fa-solid fa-arrow-right"></i></a></li>
            </ul>
          </div>

          <div className="sidebar-widget recent-posts-widget">
            <h3>Recent Posts</h3>
            <div className="recent-post-item">
              <img src="./src/assets/itco.vercel.app-image (22).png" alt="Post" />
              <div className="recent-post-info">
                <span className="post-date"><i className="fa-regular fa-calendar"></i> 12 May</span>
                <h4>Recent Post One</h4>
              </div>
            </div>
            <div className="recent-post-item">
              <img src="./src/assets/itco.vercel.app-image (23).png" alt="Post" />
              <div className="recent-post-info">
                <span className="post-date"><i className="fa-regular fa-calendar"></i> 10 May</span>
                <h4>Recent Post Two</h4>
              </div>
            </div>
          </div>

          <div className="sidebar-widget tags-widget">
            <h3>Tags</h3>
            <div className="tags-list">
              <a href="#">Interior</a>
              <a href="#">Software</a>
              <a href="#">Design</a>
              <a href="#">WebPlanting</a>
              <a href="#">Daily Inspiration</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="blog-newsletter-banner">
        <h3>Subscribe to Our Newsletter for daily Updates</h3>
        <div className="blog-newsletter-form">
          <input type="email" placeholder="Enter Your Email" />
          <button type="button" className="btn-subscribe">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default BlogContent;
