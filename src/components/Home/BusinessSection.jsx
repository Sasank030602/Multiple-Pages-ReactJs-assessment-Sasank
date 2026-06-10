import React from "react";
import "../../App.css";

function BusinessSection() {
  return (
    <>
      <section className="business-section">
        <div className="containersss">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="sub-title">Business Process</p>

              <h1 className="main-title">
                Easy Way Build Success <br />
                your Buisness Pla
              </h1>

              <p className="desc">
                Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions. Unlock The Hidden Power Of The Data You Already Have And Hand.
              </p>

              <div className="progress-box">
                <div className="progress-label">
                  Productivity
                  <div className="progress-bar-custom" style={{ width: "80%" }}>
                    <div className="progress-percent">80%</div>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill p1"></div>
                </div>
              </div>

              <div className="progress-box">
                <div className="progress-label">
                  Digital Marketing
                  <div className="progress-bar-custom" style={{ width: "75%" }}>
                    <div className="progress-percent">75%</div>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill p2"></div>
                </div>
              </div>

              <div className="progress-box">
                <div className="progress-label">
                  Digital Marketing
                  <div className="progress-bar-custom" style={{ width: "90%" }}>
                    <div className="progress-percent">90%</div>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill p3"></div>
                </div>
              </div>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="./src/assets/itco.vercel.app-image (14).png"
                className="business-img"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="stats-wrapper">
        <div className="stats-box d-flex justify-content-between align-items-center">

          <div className="stat-item d-flex align-items-center">
            <img src="./src/assets/management.png" />
            <div>
              <h2>200+</h2>
              <p>Team Member</p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="stat-item d-flex align-items-center">
            <img src="./src/assets/completed-task.png" />
            <div>
              <h2>25K+</h2>
              <p>Complete Project</p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="stat-item d-flex align-items-center">
            <img src="./src/assets/team.png" />
            <div>
              <h2>18K+</h2>
              <p>Client Review</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default BusinessSection;