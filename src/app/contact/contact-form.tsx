"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const availableServices = [
  "Advertise",
  "Web Design",
  "SaaS / E-Commerce",
  "SaaS Development",
  "E-commerce Development",
  "Website Care & Maintenance",
  "Digital Marketing & Media Buying",
  "CRM & Lead Management",
  "Content & Brand Management",
  "Business Automation & Integrations",
  "Digital Strategy & Advisory",
  "Christian non-profit Website Initiative",
  "Something else",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  const requestedMessage = searchParams.get("message") || "";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [service, setService] = useState(availableServices.includes(requestedService) ? requestedService : "");
  const [message, setMessage] = useState(requestedMessage.slice(0, 5000));
  const formStartedAt = useRef<number | null>(null);

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.formStartedAt = String(formStartedAt.current ?? Date.now());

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
      formStartedAt.current = Date.now();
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
    <form id="contact-quote" className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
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
          <option>Advertise</option>
          <option>Web Design</option>
          <option>SaaS / E-Commerce</option>
          <option>SaaS Development</option>
          <option>E-commerce Development</option>
          <option>Website Care &amp; Maintenance</option>
          <option>Digital Marketing &amp; Media Buying</option>
          <option>CRM &amp; Lead Management</option>
          <option>Content &amp; Brand Management</option>
          <option>Business Automation &amp; Integrations</option>
          <option>Digital Strategy &amp; Advisory</option>
          <option>Christian non-profit Website Initiative</option>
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
        Share your goals, requirements and expected timeline. If you arrived
        with a suggested message, feel free to edit it before sending.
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
