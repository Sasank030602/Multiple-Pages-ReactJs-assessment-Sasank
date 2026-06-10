import React from "react";
import "../../App.css";

function Navbar() {
    return (
        <>
            <div className="content">
                <div className="left">
                    <span><i className="fa-solid fa-location-dot"></i> Jones Street, New York, USA</span>
                    <span className="divider"></span>
    
                    <span><i className="fa-regular fa-envelope"></i> info@example.com</span>
                    <span className="divider"></span>
    
                    <span><i className="fa-solid fa-phone"></i> +70 264 566 579</span>
                </div>
    
                <div className="right">
                    <a href="#">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-instagram"></i>
                    </a>
                </div>
            </div>
        </>
    )
}

export default Navbar;
