// Projects component.

"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Residential Building",
    category: "Building",
    location: "New York, USA",
    image: "/images/project-1.png",
  },
  {
    id: 2,
    title: "Commercial Office Complex",
    category: "Commercial",
    location: "London, UK",
    image: "/images/project-2.png",
  },
  {
    id: 3,
    title: "Modern Interior Design",
    category: "Interior",
    location: "Dubai, UAE",
    image: "/images/project-3.png",
  },
  {
    id: 4,
    title: "Highway Development",
    category: "Building",
    location: "Texas, USA",
    image: "/images/project-4.png",
  },
  {
    id: 5,
    title: "Luxury Apartment",
    category: "Commercial",
    location: "Singapore",
    image: "/images/project-5.png",
  },
  {
    id: 6,
    title: "Building Renovation",
    category: "Interior",
    location: "Toronto, Canada",
    image: "/images/project-6.png",
  },
];

const categories = ["All", "Building", "Commercial", "Interior"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section" id="projects">
      <div className="container">

        <div className="projects-heading">
          <span>OUR PORTFOLIO</span>
          <h2>Our Latest Projects</h2>
          <p>
            Explore our recent construction projects
            and discover the quality of our work.
          </p>
        </div>

        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>

              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <a
                  href="#contact"
                  className="project-view"
                  aria-label={`View ${project.title}`}
                >
                  <ArrowUpRight size={24} />
                </a>
              </div>

              <div className="project-info">
                <span>{project.location}</span>
                <h3>{project.title}</h3>
                <small>{project.category}</small>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
