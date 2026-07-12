"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui";

const PROJECT_TYPES = [
  "SaaS Platform",
  "Web Application",
  "Mobile App",
  "AI Solution",
  "Business Automation",
  "UI/UX Design",
  "Digital Transformation",
  "Other",
];

const CONTACT_EMAIL = "hello@nxtbrn.digital";

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-paper placeholder:text-muted focus:border-accent focus:outline-none";
const labelClass = "mb-2 block text-sm font-medium text-paper/90";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const fullName = form.get("fullName") as string;
    const company = form.get("company") as string;
    const email = form.get("email") as string;
    const phone = form.get("phone") as string;
    const projectType = form.get("projectType") as string;
    const budget = form.get("budget") as string;
    const timeline = form.get("timeline") as string;
    const description = form.get("description") as string;

    const subject = `Project Enquiry: ${fullName || "New Enquiry"}${
      company ? ` (${company})` : ""
    }`;
    const body = [
      `Full Name: ${fullName}`,
      `Company Name: ${company}`,
      `Email: ${email}`,
      `Phone Number: ${phone}`,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      `Expected Timeline: ${timeline}`,
      "",
      "Project Description:",
      description,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="fullName">
            Full Name
          </label>
          <input required id="fullName" name="fullName" className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="company">
            Company Name
          </label>
          <input id="company" name="company" className={inputClass} placeholder="Company (optional)" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input
            required
            type="email"
            id="email"
            name="email"
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            Phone Number
          </label>
          <input id="phone" name="phone" className={inputClass} placeholder="+60 12-345 6789" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="projectType">
            Project Type
          </label>
          <select required id="projectType" name="projectType" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a project type
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="budget">
            Estimated Budget
          </label>
          <input id="budget" name="budget" className={inputClass} placeholder="e.g. RM10,000 – RM30,000" />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="timeline">
          Expected Timeline
        </label>
        <input id="timeline" name="timeline" className={inputClass} placeholder="e.g. 2–3 months" />
      </div>

      <div>
        <label className={labelClass} htmlFor="description">
          Project Description
        </label>
        <textarea
          required
          id="description"
          name="description"
          rows={5}
          className={inputClass}
          placeholder="Tell us about the problem you're solving and what you have in mind."
        />
      </div>

      <div className="flex flex-col items-start gap-3">
        <Button type="submit">Submit Project Enquiry</Button>
        {status === "sent" && (
          <p className="text-sm text-muted">
            Your email client should now be open with your enquiry pre-filled —
            send it across and we&rsquo;ll get back to you shortly.
          </p>
        )}
      </div>
    </form>
  );
}
