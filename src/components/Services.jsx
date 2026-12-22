// Services component.

import {
  Building2,
  Truck,
  Drill,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Building",
    description:
      "A building, or edifice, is a structure with a roof and walls standing.",
  },
  {
    icon: Truck,
    title: "Road Construction",
    description:
      "Road construction involves the use of asphalt, liquid asphalt, concrete, soil stabilization, rebar, paving and pavement recycling machines, and other road repair materials.",
  },
  {
    icon: Drill,
    title: "Maintenance",
    description:
      "All are assigned responsibilities relate to the maintenance mode.",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>

                <div className="service-icon">
                  <div className="icon-triangle"></div>
                  <Icon size={82} strokeWidth={1.5} />
                </div>

                <h3>{service.title}</h3>

                <div className="service-line"></div>

                <p>{service.description}</p>

                <a href="#contact" className="service-button">
                  Read More
                  <ArrowUpRight size={17} />
                </a>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
