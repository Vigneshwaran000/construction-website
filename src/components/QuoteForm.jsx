// QuoteForm component.

"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert("Thank you! Your enquiry has been received.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  }

  return (
    <section className="quote-section" id="contact">
      <div className="container quote-container">

        <div className="quote-content">
          <span className="quote-label">GET IN TOUCH</span>

          <h2>
            Let's Discuss Your
            <span> Next Project</span>
          </h2>

          <p>
            Have a construction project in mind?
            Tell us about your requirements and our
            team will help you find the right solution.
          </p>

          <div className="quote-contact">
            <strong>Let's build something great together.</strong>
            <span>Professional service. Quality results.</span>
          </div>
        </div>

        <form className="quote-form" onSubmit={handleSubmit}>
          <h3>Request a Free Quote</h3>

          <div className="quote-fields">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option value="Building">Building</option>
              <option value="Road Construction">
                Road Construction
              </option>
              <option value="Maintenance">Maintenance</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="Tell us about your project..."
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />

          <button type="submit" className="quote-submit">
            SEND REQUEST
            <Send size={17} />
          </button>
        </form>

      </div>
    </section>
  );
}
