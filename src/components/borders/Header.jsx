import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../App.css";

const navItems = [
  {
    label: "Home",
    hasDropdown: false,
    path: "/home",
  },
  {
    label: "About",
    hasDropdown: false,
    path: "/about",
  },
  {
    label: "Services",
    hasDropdown: true,
    links: [
      { name: "Services", path: "/services" },
    ],
  },
  {
    label: "Pages",
    hasDropdown: true,
    links: [
      { name: "Team", path: "/team" },
    ],
  },
   {
    label: "Blog",
    hasDropdown: true,
    links: [
      { name: "Blog Details", path: "/blog-details" },
    ],
  },
  {
    label: "Contact",
    hasDropdown: false,
    path: "/contact",
  },
];

function Header() {
  const [openIndex, setOpenIndex] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="container">
      <div className="box">
        <div className="logo">
          <img src="/src/assets/itco.vercel.app-image (1).png" alt="ITCO Logo" />
        </div>

        <nav className="nav" ref={navRef}>
          {navItems.map((item, index) => (
            <div
              key={item.label}
              className="nav-item-wrapper"
              onMouseEnter={() => item.hasDropdown && setOpenIndex(index)}
              onMouseLeave={() => setOpenIndex(null)}
            >
              {item.hasDropdown ? (
                <span className="nav-link-item">
                  {item.label}
                  <i
                    className={`bi bi-chevron-down nav-arrow ${
                      openIndex === index ? "nav-arrow-open" : ""
                    }`}
                  ></i>
                </span>
              ) : (
                <Link to={item.path || "/"} className="nav-link-item">
                  {item.label}
                </Link>
              )}

              {item.hasDropdown && openIndex === index && (
                <div className="nav-dropdown">
                  {item.links?.map((link) => (
                    <Link key={link.name} to={link.path} className="nav-dropdown-item">
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button className="green">Get A Free Quote</button>
      </div>
    </div>
  );
}

export default Header;