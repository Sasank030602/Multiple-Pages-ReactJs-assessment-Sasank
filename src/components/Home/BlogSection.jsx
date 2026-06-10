import React from "react";
import "../../App.css";

function BlogSection() {
  return (
    <section className="blog-section">
      <div className="contain">
        <p className="blog-sub">Our Blogs</p>
        <h2 className="blog-title">
          Let's Checkout Our All <br /> Latest News
        </h2>

        <div className="row mt-4">
          <div className="col-md-6">
            <div className="blog-left">
              <a href="#">
                <img
                  src="./src/assets/itco.vercel.app-image (14).png"
                  className="blog-main-img"
                />
              </a>

              <div className="blog-meta">
                <a href="#">
                  <span>👤 Admin</span>
                </a>
                <a href="#">
                  <span>📅 October 2, 2023</span>
                </a>
              </div>

              <a href="#" className="blog-heading">
                Everything you need to learn about IT Solution for your Company.
              </a>
            </div>
          </div>

          <div className="col-md-6">
            <div className="blog-right-box">
              <a href="#">
                <img
                  src="./src/assets/itco.vercel.app-image (11).png"
                  className="blog-small-img"
                />
              </a>

              <div className="blog-content">
                <div className="blog-meta">
                  <a href="#">
                    <span>👤 Admin</span>
                  </a>
                  <a href="#">
                    <span>📅 Dec 27, 2023</span>
                  </a>
                </div>

                <a href="#" className="blog-text">
                  Everything you need to learn about IT Solution for your
                  Company.
                </a>

                <a href="#" className="read-more">
                  Read More →
                </a>
              </div>
            </div>

            <hr />

            <div className="blog-right-box">
              <a href="#">
                <img
                  src="./src/assets/itco.vercel.app-image (12).png"
                  className="blog-small-img"
                />
              </a>

              <div className="blog-content">
                <div className="blog-meta">
                  <a href="#">
                    <span>👤 Admin</span>
                  </a>
                  <a href="#">
                    <span>📅 Dec 27, 2023</span>
                  </a>
                </div>

                <a href="#" className="blog-text">
                  New Technology for System Security to improve security system.
                </a>

                <a href="#" className="read-more">
                  Read More →
                </a>
              </div>
            </div>

            <hr />

            <div className="blog-right-box">
              <a href="#">
                <img
                  src="./src/assets/itco.vercel.app-image (13).png"
                  className="blog-small-img"
                />
              </a>

              <div className="blog-content">
                <div className="blog-meta">
                  <a href="#">
                    <span>👤 Admin</span>
                  </a>
                  <a href="#">
                    <span>📅 Dec 27, 2023</span>
                  </a>
                </div>

                <a href="#" className="blog-text">
                  Analytical Solutions lorem ipsum take a trivial example.
                </a>

                <a href="#" className="read-more">
                  Read More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
