"use client";

import type { SubmitEvent } from "react";
import { ArrowRight } from "lucide-react";

const contactFields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "company", label: "Company (if any)", type: "text", autoComplete: "organization", required: false },
  { name: "email", label: "Your Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", required: true },
  { name: "office", label: "Office Number (optional)", type: "tel", autoComplete: "off", required: false },
  { name: "location", label: "Where do you want to open stores?", type: "text", autoComplete: "off", required: false, placeholder: "Location, City..." },
] as const;

const questions = [
  { name: "operating", label: "Are you currently operating any businesses?", options: ["Yes", "No"] },
  { name: "experience", label: "Do you have any prior experience in business?", options: ["Yes", "No"] },
  { name: "capital", label: "What is your source of capital for this venture?", options: ["I Need a Business Loan", "Pension", "Savings", "Business Partner", "Friends / Family", "None of the above"] },
  { name: "timeline", label: "When will you plan to opening your outlet?", options: ["1 Month", "2 - 3 Months", "3 - 6 Months", "6-12 Months"] },
];

const controlClass = "min-h-11 w-full rounded-xl border border-line bg-cream px-3.5 py-3 text-base font-normal text-navy placeholder:text-muted focus-visible:outline-2 focus-visible:outline-cyan";

function submitApplication(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const answers = [
    ...contactFields,
    ...questions,
    { name: "message", label: "Your Message / Any Questions" },
  ].flatMap(({ name, label }) => {
    const answer = String(data.get(name) ?? "").trim();
    return answer ? [`${label}: ${answer}`] : [];
  });

  const query = new URLSearchParams({
    phone: "60123317977",
    text: ["Hello Wash Studio, I’m interested in becoming a laundry franchisee.", ...answers].join("\n"),
    type: "phone_number",
    app_absent: "0",
  });
  window.location.assign(`https://api.whatsapp.com/send/?${query}`);
}

export function FranchiseSignupForm() {
  return (
    <form
      aria-label="Laundry franchise application"
      method="post"
      onSubmit={submitApplication}
      className="space-y-6 rounded-3xl border border-line bg-white p-5 sm:p-8"
    >
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
        {contactFields.map((field) => (
          <label key={field.name} className="grid min-w-0 content-end gap-1.5 text-sm font-semibold text-navy">
            <span>{field.label}{field.required && " (required)"}</span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              maxLength={400}
              placeholder={"placeholder" in field ? field.placeholder : undefined}
              className={controlClass}
            />
          </label>
        ))}
      </div>

      <div className="grid gap-x-5 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
        {questions.map(({ name, label, options }) => (
          <label key={name} className="grid min-w-0 content-end gap-1.5 text-sm font-semibold text-navy">
            <span>{label} (required)</span>
            <select name={name} required defaultValue="" className={controlClass}>
              <option value="" disabled>Select an option</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>

      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        <span>Your Message / Any Questions (required)</span>
        <textarea name="message" rows={4} required maxLength={2000} className={`${controlClass} resize-y`} />
      </label>
      <div>
        <button type="submit" className="btn-press inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-bold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
          Submit <ArrowRight size={16} aria-hidden="true" />
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">Your application details open in WhatsApp for you to review and send.</p>
      </div>
    </form>
  );
}
