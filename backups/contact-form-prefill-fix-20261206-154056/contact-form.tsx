"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service") || "";
    const requestedMessage = params.get("message") || "";

    const availableServices = [
      "Web Design",
      "SaaS / E-Commerce",
      "Website Care & Maintenance",
      "Digital Marketing & Media Buying",
      "CRM & Lead Management",
      "Content & Brand Management",
      "Business Automation & Integrations",
      "Digital Strategy & Advisory",
      "Something else",
    ];

    if (availableServices.includes(requestedService)) {
      setService(requestedService);
    }

    if (requestedMessage) {
      setMessage(requestedMessage.slice(0, 5000));
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We could not send your enquiry. Please try again.");
      }

      setStatus("success");
      setFeedback("Thank you. Your enquiry has been received.");
      form.reset();
      setService("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
          />
        </label>

        <label>
          Email address
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label>
        What do you need?
        <select
          name="service"
          required
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          <option value="">Select a service</option>
          <option>Web Design</option>
          <option>SaaS / E-Commerce</option>
          <option>Website Care &amp; Maintenance</option>
          <option>Digital Marketing &amp; Media Buying</option>
          <option>CRM &amp; Lead Management</option>
          <option>Content &amp; Brand Management</option>
          <option>Business Automation &amp; Integrations</option>
          <option>Digital Strategy &amp; Advisory</option>
          <option>Something else</option>
        </select>
      </label>

      <label>
        Tell us about your project
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={7}
          placeholder="A little about your goals, requirements and timeline..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>

      <p className="contact-message-disclaimer">
        This is a suggested message to help you get started. Feel free to edit
        it, remove anything that does not apply, and tell us exactly what you need.
      </p>

      <button
        className="button-primary form-submit"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
        <ArrowUpRight size={17} />
      </button>

      {feedback && (
        <p className={`form-feedback ${status}`} role="status">
          {status === "success" && <CheckCircle2 size={17} />}
          {feedback}
        </p>
      )}
    </form>
  );
}
