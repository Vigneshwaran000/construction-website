// Footer component.

"use client";

import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const services = [
  "Building Construction",
  "Road Construction",
  "Maintenance",
  "Interior Design",
];

export default function Footer() {
  return (
    <footer className="footer-section" id="footer">
      <div className="container">

        <div className="footer-grid">

          {/* Company */}
          <div className="footer-about">
            <h2 className="footer-logo">
              CON<span>STRUCT</span>
            </h2>

            <p>
              Building your vision with quality and
              excellence. We deliver professional
              construction solutions with reliability
              and innovation.
            </p>

            <div className="footer-socials">
  <a href="#" aria-label="Facebook">f</a>
  <a href="#" aria-label="Instagram">◎</a>
  <a href="#" aria-label="LinkedIn">in</a>
  <a href="#" aria-label="Twitter">𝕏</a>
</div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#projects">Our Projects</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact Us</a>
          </div>

          {/* Services */}
          <div className="footer-links">
            <h3>Our Services</h3>

            {services.map((service) => (
              <a href="#services" key={service}>
                {service}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Contact Information</h3>

            <p>
              <MapPin size={18} />
              <span>Your Company Address</span>
            </p>

            <p>
              <Phone size={18} />
              <span>+91 XXXXX XXXXX</span>
            </p>

            <p>
              <Mail size={18} />
              <span>info@example.com</span>
            </p>

          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CONSTRUCT.
            All Rights Reserved.
          </p>

          <a href="#home">
            Back to Top <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}
