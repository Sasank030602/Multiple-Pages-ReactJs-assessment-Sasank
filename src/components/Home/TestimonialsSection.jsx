import React from "react";
import SliderLib from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../App.css";

// CJS/ESM interop: Vite may resolve react-slick as a module object
const Slider = SliderLib.default || SliderLib;

const testimonials = [
  {
    id: 1,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Joshua Liddell",
    role: "Company Owner",
    img: "./src/assets/itco.vercel.app-image (29).png",
  },
  {
    id: 2,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Arush Aggarwal",
    role: "Senior Manager",
    img: "./src/assets/itco.vercel.app-image (30).png",
  },
  {
    id: 3,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Rosy Flower Gaggero",
    role: "Ceo And Founder",
    img: "./src/assets/itco.vercel.app-image (31).png",
  },
  {
    id: 4,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Joshua Liddell",
    role: "Company Owner",
    img: "./src/assets/itco.vercel.app-image (29).png",
  },
  {
    id: 5,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Arush Aggarwal",
    role: "Senior Manager",
    img: "./src/assets/itco.vercel.app-image (30).png",
  },
  {
    id: 6,
    text: '"I requested a UI update gig and received job excellent from Maria! talented young UI/UX designer who will beat your expectation! and quick feedback. Will definitely work with again!"',
    name: "Rosy Flower Gaggero",
    role: "Ceo And Founder",
    img: "./src/assets/itco.vercel.app-image (31).png",
  },
];

const sliderSettings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 600,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

function TestimonialsSection() {
  return (
    <section className="client-testimonial-section">
      <div className="container text-center">
        <p className="client-test-sub">Clients Testimonials</p>
        <h2 className="client-test-title">What Our Customers Say</h2>

        <div className="testimonials-slider-wrapper">
          <Slider {...sliderSettings}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="client-slide">
                <div className="client-card">
                  <div className="client-top">
                    <div className="client-stars">
                      <div className="stars">★★★★★</div>
                      <span className="client-quotes">''</span>
                    </div>
                    <p>{testimonial.text}</p>
                  </div>
                  <div className="client-bottom">
                    <img src={testimonial.img} alt={testimonial.name} />
                    <div>
                      <h5>{testimonial.name}</h5>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;