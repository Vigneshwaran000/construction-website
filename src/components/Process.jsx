// Process component.

import {
  FileCheck,
  HardHat,
  Building2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileCheck,
    title: "Agency / Bidding",
    description:
      "Ensure design documents are reviewed and permitted.",
  },
  {
    number: "02",
    icon: HardHat,
    title: "Construction",
    description:
      "Helps to coordinate furnishings and move-in process.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Project Execution",
    description:
      "Client directs move in of equipment, operations and staff.",
  },
];

export default function Process() {
  return (
    <section className="process-section" id="process">
      <div className="container">

        <div className="process-heading">
          <span>HOW?</span>
          <h2>
            How it works
            <br />
            <span>in construction?</span>
          </h2>
          <p>
            Slogan creation for your construction company
            is crucial for the overall branding. We turn
            ideas and visions into successful projects.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="process-card" key={step.number}>

                <div className="process-icon">
                  <Icon size={38} strokeWidth={1.5} />
                </div>

                <span className="process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
