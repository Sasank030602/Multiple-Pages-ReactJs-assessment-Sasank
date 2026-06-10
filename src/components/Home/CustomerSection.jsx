import React from "react";
import "../../App.css";

function CustomerSection() {
  return (
    <section className="brand-section">
      <div className="containersssss text-center">

        <p className="brand-text">
          We have more than <span>270+</span> Happy Customers <br /> with satisfaction
        </p>

        <div className="row justify-content-center align-items-center mt-4">

          <div className="col-6 col-md-2">
            <img src="./src/assets/itco.vercel.app-brand1.png" className="brand-logo" />
          </div>

          <div className="col-6 col-md-2">
            <img src="./src/assets/itco.vercel.app-brand2.png" className="brand-logo" />
          </div>

          <div className="col-6 col-md-2">
            <img src="./src/assets/itco.vercel.app-brand3.png" className="brand-logo" />
          </div>

          <div className="col-6 col-md-2">
            <img src="./src/assets/itco.vercel.app-brand4.png" className="brand-logo" />
          </div>

          <div className="col-6 col-md-2">
            <img src="./src/assets/itco.vercel.app-brand5.png" className="brand-logo" />
          </div>

        </div>

      </div>
    </section>
  );
}

export default CustomerSection;