import React from 'react';
import '../../App.css';

import img1 from '../../assets/itco.vercel.app-image (42).png';
import img2 from '../../assets/itco.vercel.app-image (43).png';
import img3 from '../../assets/itco.vercel.app-image (44).png';
import img4 from '../../assets/itco.vercel.app-image (45).png';
import img5 from '../../assets/itco.vercel.app-image (46).png';
import img6 from '../../assets/itco.vercel.app-image (47).png';

import icon1 from '../../assets/management.png';
import icon2 from '../../assets/software.png';
import icon3 from '../../assets/app-development.png';
import icon4 from '../../assets/dashboard.png';
import icon5 from '../../assets/completed-task.png';
import icon6 from '../../assets/itco.vercel.app-image (24).png';

const servicesData = [
  {
    id: 1,
    title: "Content Management",
    desc: "We focus on the best practices it solutions and for services.",
    img: img1,
    icon: icon1
  },
  {
    id: 2,
    title: "Information Security",
    desc: "We focus on the best practices it solutions and for services.",
    img: img2,
    icon: icon2
  },
  {
    id: 3,
    title: "App Development",
    desc: "We focus on the best practices it solutions and for services.",
    img: img3,
    icon: icon3
  },
  {
    id: 4,
    title: "Data Analysis",
    desc: "We focus on the best practices it solutions and for services.",
    img: img4,
    icon: icon4
  },
  {
    id: 5,
    title: "Task Management",
    desc: "We focus on the best practices it solutions and for services.",
    img: img5,
    icon: icon5
  },
  {
    id: 6,
    title: "Tech Support Pro",
    desc: "We focus on the best practices it solutions and for services.",
    img: img6,
    icon: icon6
  }
];

function ServicesGrow() {
  return (
    <div className="services-grow-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <p className="services-grow-subtitle">What We Do</p>
          <h2 className="services-grow-title">Services That Help You<br/>Grow</h2>
        </div>

        <div className="services-grow-grid">
          {servicesData.map((service) => (
            <div className="services-grow-grid-item" key={service.id}>
              <div className="services-grow-card">
                <div className="services-grow-img-wrapper">
                  <img src={service.img} alt={service.title} className="services-grow-img" />
                </div>
                <div className="services-grow-content">
                  <div className="services-grow-header">
                    <h4>{service.title}</h4>
                    <img src={service.icon} alt="icon" className="services-grow-icon" />
                  </div>
                  <p>{service.desc}</p>
                  <a href="#" className="services-grow-link">
                    Read More <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesGrow;
