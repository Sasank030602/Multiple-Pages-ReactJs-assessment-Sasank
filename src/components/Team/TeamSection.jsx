import React from 'react';
import '../../App.css'; 

import team1 from '../../assets/itco.vercel.app-image (32).png'; 
import team2 from '../../assets/itco.vercel.app-image (33).png';
import team3 from '../../assets/itco.vercel.app-image (34).png';
import team4 from '../../assets/itco.vercel.app-image (35).png'; 
import team5 from '../../assets/itco.vercel.app-image (36).png';
import team6 from '../../assets/itco.vercel.app-image (37).png';

const teamData = [
  { id: 1, name: "Edoardo Romussi", role: "UI/UX Designer", img: team1 },
  { id: 2, name: "Jessica James", role: "Marketing Coordinator", img: team2 },
  { id: 3, name: "Ardian Williams", role: "Web Designer", img: team3 },
  { id: 4, name: "Laci Pletcher", role: "Process Analyst", img: team4 },
  { id: 5, name: "Alex Brown", role: "Co-Founder", img: team5 },
  { id: 6, name: "Rebecca Davis", role: "Web Developer", img: team6 }
];

function TeamSection() {
  return (
    <section className="team-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <p className="team-subtitle">Our Team Members</p>
          <h2 className="team-title">Building A Smarter future<br/>Through IT</h2>
        </div>

        <div className="team-grid">
          {teamData.map((member) => (
            <div className="team-grid-item" key={member.id}>
              <div className="team-card">
                
                <div className="team-img-wrapper">
                  <img src={member.img} alt={member.name} className="team-img" />
                  
                  <div className="team-social">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>

                <div className="team-info">
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="team-newsletter-custom">
          <h3>Subscribe to Our Newsletter for daily Updates</h3>
          <div className="team-newsletter-form-custom">
            <input type="email" placeholder="Enter Your Email" />
            <button type="button" className="btn-subscribe-custom">Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
