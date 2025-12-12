// src/components/Home/AboutSection.tsx
import React from "react";

interface AboutData {
  shortDescription: string;
  imageOne: string;
  clients: number;
  yearsOfService: number;
  employees: number;
}

interface Props {
  data: AboutData;
}

const AboutSection: React.FC<Props> = ({ data }) => {
  return (
    <section className="section-full p-t80 content-inner-2 bg-grey">
      <div className="container">
        <div className="row align-items-center">
          {/* Left content */}
          <div className="col-md-6 col-lg-6 mb-4 mb-md-0">
            <div className="section-head style-1">
              <h1 className="text-primary mb-2">GreenHill Consulting LLP</h1>
              <h5 className="mb-3">
                Your Trusted Partner in Executive Search and Mid-to-Senior Level Talent Acquisition
              </h5>
              <p>{data.shortDescription}</p>
              <a href="/about-us" className="btn btn-outline btn-primary btn-with-arrow mt-3">
                Know More
                <span>
                  <i className="fas fa-chevron-right"></i>
                </span>
              </a>
            </div>
          </div>

          {/* Right image */}
          <div className="col-md-6 col-lg-6 position-relative">
            <img
              src="/images/porto_dots2.png"
              alt="Decorative dots"
              width={149}
              height={142}
              style={{ position: "absolute", top: "36px", right: "1%" }}
            />
            <div className="strong-shadow rounded strong-shadow-top-right">
              <img
                src={data.imageOne}
                className="img-fluid border border-width-10 border-color-light rounded box-shadow-3"
                alt="About Us"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
