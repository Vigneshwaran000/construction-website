// Hero component.

"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  ArrowUpRight,
} from "lucide-react";

const slides = [
  {
    label: "NEW PROJECTS",
    title: "Don't get framed by the competition,",
    highlight: "trust our solid reputation.",
    description: "Committed to superior quality and results.",
    button: "OUR PROJECTS",
    image: "/images/hero-construction.jpg",
  },
  {
    label: "QUALITY CONSTRUCTION",
    title: "We'll get it done,",
    highlight: "like us there are none.",
    description: "Committed to superior quality and results.",
    button: "WHY CHOOSE US",
    image: "/images/hero-construction-2.jpg",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
  const timer = setInterval(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, 5000);

  return () => clearInterval(timer);
}, []);

  const slide = slides[active];

  return (
    <section
  className="hero"
  style={{
    backgroundImage: `url("${slide.image}")`,
  }}
>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <span className="hero-label">
          {slide.label}
        </span>

        <h1>
          {slide.title}
          <br />
          <span>{slide.highlight}</span>
        </h1>

        <p>{slide.description}</p>

        <div className="hero-actions">
          <a href="#projects" className="hero-button">
            {slide.button}
            <ArrowUpRight size={18} />
          </a>

          <a href="#about" className="hero-video">
            <span className="play-icon">
              <Play size={17} fill="currentColor" />
            </span>
            <span>
              <strong>Why choose us?</strong>
              <small>WATCH VIDEO</small>
            </span>
          </a>
        </div>
      </div>

      <div className="hero-slider">
        <button
          onClick={() =>
            setActive((active - 1 + slides.length) % slides.length)
          }
          aria-label="Previous slide"
        >
          <ArrowLeft size={20} />
        </button>

        <span>
          0{active + 1} / 0{slides.length}
        </span>

        <button
          onClick={() =>
            setActive((active + 1) % slides.length)
          }
          aria-label="Next slide"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
}
