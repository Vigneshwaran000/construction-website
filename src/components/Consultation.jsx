// Consultation component.

import { ArrowUpRight, PhoneCall } from "lucide-react";

export default function Consultation() {
  return (
    <section className="consultation-section">
      <div className="container consultation-container">

        <div className="consultation-content">
          <span className="consultation-label">
            LET'S BUILD SOMETHING GREAT
          </span>

          <h2>
            Need Help With Your
            <span> Construction Project?</span>
          </h2>

          <p>
            Get professional guidance from our experienced
            construction team. Let's discuss your project
            and bring your vision to life.
          </p>

          <a href="#contact" className="consultation-button">
            GET FREE CONSULTATION
            <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="consultation-icon">
          <PhoneCall size={85} strokeWidth={1.2} />
        </div>

      </div>
    </section>
  );
}
