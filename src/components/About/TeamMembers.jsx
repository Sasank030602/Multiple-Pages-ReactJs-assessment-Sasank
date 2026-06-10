import React, { useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../App.css';
import team1 from '../../assets/itco.vercel.app-image (32).png';
import team2 from '../../assets/itco.vercel.app-image (33).png';
import team3 from '../../assets/itco.vercel.app-image (34).png';
import team4 from '../../assets/itco.vercel.app-image (35).png';
import team5 from '../../assets/itco.vercel.app-image (36).png';
import team6 from '../../assets/itco.vercel.app-image (37).png';

const teamData = [
  { name: 'Edoardo Romussi', role: 'UI/Ux Designer', image: team1 },
  { name: 'Jessica James', role: 'Marketing Coordinator', image: team2 },
  { name: 'Ardian Williams', role: 'Web Designer', image: team3 },
  { name: 'Laci Pletcher', role: 'Process Analyst', image: team4 },
  { name: 'Alex Brown', role: 'Co-Founder', image: team5 },
  { name: 'Rebecca Davis', role: 'Web Developer', image: team6 }
];

// Fix for Vite / React Slick default export issue
const SlickSlider = typeof Slider === 'function' ? Slider : Slider.default;

function TeamMembers() {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="team-section">
      <div className="team-header">
        <div className="team-header-left">
          <div className="team-subtitle">Our Team Members</div>
          <h2 className="team-title">Building A Smarter future<br/>Through IT</h2>
        </div>
        <div className="team-arrows">
          <button className="team-arrow-btn" onClick={() => sliderRef.current.slickPrev()}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button className="team-arrow-btn" onClick={() => sliderRef.current.slickNext()}>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>

      <div className="team-slider-container">
        <SlickSlider ref={sliderRef} {...settings}>
          {teamData.map((member, index) => (
            <div className="team-slide-wrapper" key={index}>
              <div className="team-card">
                <div className="team-img-wrapper">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="team-img" 
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x450'; }} 
                  />
                  <div className="team-social">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-twitter"></i></a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-instagram"></i></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>
                <div className="team-info">
                  <div className="team-name">
                    {member.name}
                  </div>
                  <p className="team-role">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </SlickSlider>
      </div>
    </div>
  );
}

export default TeamMembers;
