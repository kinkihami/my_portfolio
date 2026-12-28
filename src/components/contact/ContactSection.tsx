"use client";

import { useState } from "react";
import { COUNTRY_CODES } from "@/content/countryCodes";
import { PROFILE_DATA } from "@/content/profile";
import { Button } from "@/components/ui/button";

const { email, phone, linkedinUrl, githubUrl, location } = PROFILE_DATA;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`Contact form returned ${res.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div>
          <h2>Need a Flutter developer? Write to me.</h2>
          <dl className="channels">
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${email}`}>{email}</a></dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a></dd>
            </div>
            <div>
              <dt>Profiles</dt>
              <dd>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{location}</dd>
            </div>
          </dl>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={100} required />
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required />
          <label htmlFor="phone">Phone (optional)</label>
          <div className="form__phone">
            <select name="countryCode" defaultValue="+91" autoComplete="tel-country-code" aria-label="Country code">
              {COUNTRY_CODES.map(([country, code]) => (
                <option key={country} value={code}>
                  {country} ({code})
                </option>
              ))}
            </select>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              pattern="[\d\s\(\)\.\-]{4,20}"
              title="Digits only, without the country code"
            />
          </div>
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" type="text" autoComplete="off" maxLength={200} required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} autoComplete="off" maxLength={5000} required />
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send message"}
          </Button>
          <p className="form__help" role="status">
            {status === "success" && "Your message was sent. I will reply by email."}
            {status === "error" && `That did not send. Please write to ${email} instead.`}
          </p>
        </form>
      </div>
    </section>
  );
}
