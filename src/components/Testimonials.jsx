// Testimonials component.

"use client";

import { useState } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const testimonials = [
  {
    name: "John Anderson",
    role: "Business Owner",
    text: "Excellent construction services! The team was professional, reliable and delivered outstanding quality. I highly recommend their work.",
    rating: 5,
    initials: "JA",
  },
  {
    name: "Sarah Williams",
    role: "Property Developer",
    text: "Their attention to detail and commitment to quality made our project successful. Communication throughout the process was excellent.",
    rating: 5,
    initials: "SW",
  },
  {
    name: "Michael Brown",
    role: "Homeowner",
    text: "A fantastic experience from beginning to end. The team completed our project with great workmanship and professionalism.",
    rating: 5,
    initials: "MB",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const testimonial = testimonials[active];

  function previous() {
    setActive((active - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setActive((active + 1) % testimonials.length);
  }

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">

        <div className="testimonials-heading">
          <span>TESTIMONIALS</span>
          <h2>What Our Clients Say</h2>
          <p>
            Our clients' satisfaction is the foundation
            of our success.
          </p>
        </div>

        <div className="testimonial-card">

          <div className="testimonial-quote-icon">
            <Quote size={35} />
          </div>

          <div className="testimonial-stars">
            {Array.from(
              { length: testimonial.rating },
              (_, index) => (
                <Star
                  key={index}
                  size={19}
                  fill="currentColor"
                />
              )
            )}
          </div>

          <p className="testimonial-text">
            "{testimonial.text}"
          </p>

          <div className="testimonial-client">
            <div className="client-avatar">
              {testimonial.initials}
            </div>

            <div>
              <h3>{testimonial.name}</h3>
              <span>{testimonial.role}</span>
            </div>
          </div>

          <div className="testimonial-navigation">
            <button onClick={previous} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>

            <span>
              0{active + 1} / 0{testimonials.length}
            </span>

            <button onClick={next} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
