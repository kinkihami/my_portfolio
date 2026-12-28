"use client";

import { useState } from "react";
import { PROFILE_DATA } from "@/content/profile";
import { Button } from "@/components/ui/button";

const { email, phone, linkedinUrl, githubUrl, location, formEndpoint } = PROFILE_DATA;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!formEndpoint) {
      window.location.assign(
        `mailto:${email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message)}`
      );
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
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
          {formEndpoint && (
            <>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
              <label htmlFor="email">Your email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </>
          )}
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" type="text" autoComplete="off" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} autoComplete="off" required />
          <Button type="submit" disabled={status === "submitting"}>
            {!formEndpoint ? "Open in email" : status === "submitting" ? "Sending…" : "Send message"}
          </Button>
          <p className="form__help" role="status">
            {!formEndpoint && "This opens your email app with the message filled in."}
            {status === "success" && "Your message was sent. I will reply by email."}
            {status === "error" && `That did not send. Please write to ${email} instead.`}
          </p>
        </form>
      </div>
    </section>
  );
}
