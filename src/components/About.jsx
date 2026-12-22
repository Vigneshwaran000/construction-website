// About component.

import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-container">

        <div className="about-image-wrapper">
          <img
            src="/images/about-construction.jpg"
            alt="Professional construction team working on a building"
            className="about-image"
          />

          <div className="about-experience">
            <strong>25+</strong>
            <span>Years of Experience</span>
          </div>
        </div>

        <div className="about-content">
          <span className="about-label">
            ABOUT OUR COMPANY
          </span>

          <h2>
            Building Your Vision
            <span> With Quality & Excellence</span>
          </h2>

          <p className="about-intro">
            We are committed to delivering exceptional
            construction solutions through quality,
            innovation and professional expertise.
          </p>

          <p className="about-description">
            Our experienced team focuses on every detail
            of your project, ensuring reliable results,
            excellent workmanship and customer satisfaction.
          </p>

          <div className="about-points">
            <div>
              <CheckCircle2 />
              Quality Construction
            </div>

            <div>
              <CheckCircle2 />
              Professional Team
            </div>

            <div>
              <CheckCircle2 />
              Reliable Services
            </div>

            <div>
              <CheckCircle2 />
              Customer Satisfaction
            </div>
          </div>

          <a href="#services" className="about-button">
            MORE ABOUT US
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
