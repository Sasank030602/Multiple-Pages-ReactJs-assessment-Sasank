import React from "react";
import "../../App.css";

function About() {
  return (
    <div className="containers py-5">
      <div className="row align-items-center gx-5">
        <div className="col-md-6">
          <div className="image-area">
            <img
              src="./src/assets/itco.vercel.app-image (9).png"
              className="main-imgs"
            />

            <img
              src="./src/assets/itco.vercel.app-image (10).png"
              className="small-img"
            />
          </div>
        </div>

        <div className="col-md-6 content-area">
          <p className="small-green">About Your Company</p>

          <h2>
            We Execute Our ideas <br />
            From The Start to Finish
          </h2>

          <p className="desce">
            Solve Business Problems And Automate Workflows With Artificial Work
            Intelligence-Based Solutions. Unlock The Hidden Power Of The Data
            You Already Have And Hand Hampers The Creativity.
          </p>

          <ul className="points">
            <li>
              <i className="fa-solid fa-square-check"></i>Development of
              Financial Models
            </li>
            <li>
              <i className="fa-solid fa-square-check"></i>Nifty team is a
              diverse network of consultants
            </li>
            <li>
              <i className="fa-solid fa-square-check"></i>Industry professionals
              with a global mindset
            </li>
          </ul>

          <button className="read-btn">Read More</button>
        </div>
      </div>
    </div>
  );
}

export default About;
