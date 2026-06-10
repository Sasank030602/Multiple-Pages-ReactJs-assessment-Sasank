import React, { useState, useRef, useEffect } from "react";
import "../../App.css";

const navItems = [
  {
    label: "Home",
    hasDropdown: true,
    links: ["Home One", "Home Two", "Home Three"],
  },
  {
    label: "About",
    hasDropdown: false,
    path: "/about",
  },
  {
    label: "Services",
    hasDropdown: true,
    links: ["Software Management", "Data Analysis", "App Development", "Software Development"],
  },
  {
    label: "Pages",
    hasDropdown: true,
    links: ["Team", "Pricing", "FAQ", "Testimonials"],
  },
  {
    label: "Blog",
    hasDropdown: true,
    links: ["Blog Grid", "Blog List", "Blog Details"],
  },
  {
    label: "Contact",
    hasDropdown: false,
  },
];

function Header() {
  const [openIndex, setOpenIndex] = useState(null);
  const navRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container">
      <div className="box">
        <div className="logo">
          <img src="./src/assets/itco.vercel.app-image (1).png" alt="ITCO Logo" />
        </div>

        <nav className="nav" ref={navRef}>
          {navItems.map((item, index) => (
            <div
              key={item.label}
              className="nav-item-wrapper"
              onMouseLeave={() => setOpenIndex(null)}
            >
              <a
                href="#"
                className="nav-link-item"
                onClick={(e) => {
                  if (item.hasDropdown) {
                    e.preventDefault();
                    toggleDropdown(index);
                  }
                }}
              >
                {item.label}
                {item.hasDropdown && (
                  <i
                    className={`bi bi-chevron-down nav-arrow ${
                      openIndex === index ? "nav-arrow-open" : ""
                    }`}
                  ></i>
                )}
              </a>

              {item.hasDropdown && openIndex === index && (
                <div className="nav-dropdown">
                  {item.links?.map((link) => (
                    <a key={link} href="#" className="nav-dropdown-item">
                      {link}
                    </a>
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