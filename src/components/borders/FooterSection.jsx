import React from "react";
import "../../App.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaRegCalendarAlt,
  FaAngleDoubleUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function FooterSection() {
  return (
    <>
      <footer className="footer">
        <div className="containe">
          <div className="row">
            <div className="col-md-3 footer__about">
              <h3 className="footer__logo"><img src="./src/assets/itco.vercel.app-image (24).png" alt="" /></h3>
              <p className="footer__description">
                Mauris ut enim sit amet lacus ornare ullamcor. Praesent placerat
                neque purus rhoncu tincidunt odio ultrices. Sed odio feugiat
                feugiat felis.
              </p>

              <div className="footer__social">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            <div className="col-md-3 footer__column">
              <h5 className="footer__title">Our Services</h5>
              <ul className="footer__list">
                <li>
                  <Link to="/tech-solutions" className="footer__link">
                    Tech Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/digital-marketing" className="footer__link">
                    Digital Marketing
                  </Link>
                </li>
                <li>
                  <Link to="/web-development" className="footer__link">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link to="/it-consulting" className="footer__link">
                    IT Consulting
                  </Link>
                </li>
                <li>
                  <Link to="/data-analytics" className="footer__link">
                    Data Analytics
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-md-3 footer__columns">
              <h5 className="footer__title">Useful Links</h5>
              <ul className="footer__list">
                <li>
                  <Link to="/what-we-do" className="footer__link">
                    What We Do
                  </Link>
                </li>
                <li>
                  <Link to="/our-team" className="footer__link">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="footer__link">
                    Our Projects
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="footer__link">
                    Faq ask
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="footer__link">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="footer__link">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-md-3 footer__columnss">
              <h5 className="footer__title">Recent Post</h5>

              <div className="footer__post">
                <img
                  src="./src/assets/itco.vercel.app-image (23).png"
                  alt=""
                  className="footer__post-img"
                />
                <div className="footer__post-content">
                  <span className="footer__post-date">
                    <FaRegCalendarAlt style={{ marginRight: "6px" }} /> May 21, 2026
                  </span>
                  <Link to="/post1" className="footer__post-link">
                    Efficiency redefined through technology.
                  </Link>
                </div>
              </div>

              <div className="footer__post">
                <img
                  src="./src/assets/itco.vercel.app-image (22).png"
                  alt=""
                  className="footer__post-img"
                />
                <div className="footer__post-content">
                  <span className="footer__post-date">
                    <FaRegCalendarAlt style={{ marginRight: "6px" }} /> May 21, 2026
                  </span>
                  <Link to="/post2" className="footer__post-link">
                    IT Solution for your Company.
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="line" />

        <div className="footer__bottom text-center">
          © <span className="footer__brand">Qubohub</span> 2024. All Rights
          Reserved
        </div>
      </footer>
      <a href="#" id="topBtn">
        <FaAngleDoubleUp />
      </a>
    </>
  );
}

export default FooterSection;