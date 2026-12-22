// Features component.

import {
  Building2,
  ShieldCheck,
  Construction,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Building2,
    title: "Building Engineering",
    description:
      "We provide professional building engineering solutions with a focus on quality, durability and innovation.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Safety is our priority. We follow strict safety standards to protect our workers and construction sites.",
  },
  {
    number: "03",
    icon: Construction,
    title: "Road Construction",
    description:
      "We deliver reliable road construction services using modern technology and quality materials.",
  },
];

export default function Features() {
  return (
    <section className="features-section">
      <div className="container">

        <div className="features-heading">
          <span>WHAT WE DO</span>
          <h2>Features at a Glance</h2>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.number}>
                <div className="feature-top">
                  <span className="feature-number">
                    {feature.number}
                  </span>

                  <div className="feature-icon">
                    <Icon size={35} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <a href="#services" className="feature-link">
                  READ MORE
                  <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
