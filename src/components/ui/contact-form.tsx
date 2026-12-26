"use client";

import { useState, type FormEvent } from "react";

interface ContactFormProps {
  recipientEmail?: string;
}

type FormStatus = "idle" | "pending" | "success" | "error";

const fieldClassName = "mt-1 w-full rounded-[var(--radius-control)] border border-brand-dark/20 bg-brand-white px-3 py-2.5 text-sm text-brand-dark placeholder:text-brand-dark/40 focus-visible:border-brand-orange";
const labelClassName = "type-ui block font-semibold text-brand-dark";

function RequiredMark() {
  return (
    <>
      <span aria-hidden="true" className="ml-1 text-brand-orange">*</span>
      <span className="sr-only"> required</span>
    </>
  );
}

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      setMessage("Check the highlighted fields and try again.");
      return;
    }

    if (!recipientEmail) {
      setStatus("error");
      setMessage("Email contact is unavailable. Please use the phone number listed here.");
      return;
    }

    const data = new FormData(form);
    const subject = `${String(data.get("inquiryType"))} â€” ${String(data.get("fullName"))}`;
    const body = [
      `Name: ${String(data.get("fullName"))}`,
      `Company / organization: ${String(data.get("company") || "Not provided")}`,
      `Email: ${String(data.get("email"))}`,
      `Phone: ${String(data.get("phone") || "Not provided")}`,
      `Inquiry type: ${String(data.get("inquiryType"))}`,
      "",
      String(data.get("message")),
    ].join("\n");
    const draftHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("pending");
    setMessage("Preparing your email draftâ€¦");
    window.setTimeout(() => {
      setStatus("success");
      setMessage("Your email app should open with a draft. Review it and send it there; the form itself does not deliver messages.");
      window.location.href = draftHref;
    }, 120);
  }

  function resetFeedback() {
    if (status !== "pending") {
      setStatus("idle");
      setMessage("");
    }
  }

  return (
    <form
      className="rounded-[var(--radius-card)] border border-brand-dark/15 bg-brand-white p-5 sm:p-6"
      noValidate
      onChange={resetFeedback}
      onSubmit={handleSubmit}
    >
      <h3 className="type-subheading uppercase">Send an inquiry</h3>
      <p className="type-ui mt-1 text-brand-dark/60">
        Submitting opens an email draft for you to review and send.
      </p>

      <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <div>
          <label className={labelClassName} htmlFor="contact-name">Full name<RequiredMark /></label>
          <input autoComplete="name" className={fieldClassName} id="contact-name" maxLength={120} name="fullName" placeholder="Your name" required />
        </div>
        <div>
          <label className={labelClassName} htmlFor="contact-company">Company / organization</label>
          <input autoComplete="organization" className={fieldClassName} id="contact-company" maxLength={160} name="company" placeholder="Your company" />
        </div>
        <div>
          <label className={labelClassName} htmlFor="contact-email">Email address<RequiredMark /></label>
          <input autoComplete="email" className={fieldClassName} id="contact-email" maxLength={254} name="email" placeholder="name@example.com" required type="email" />
        </div>
        <div>
          <label className={labelClassName} htmlFor="contact-phone">Phone number</label>
          <input autoComplete="tel" className={fieldClassName} id="contact-phone" inputMode="tel" maxLength={40} name="phone" placeholder="+62 â€¦" type="tel" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClassName} htmlFor="contact-inquiry">Subject / inquiry type<RequiredMark /></label>
          <select className={fieldClassName} defaultValue="" id="contact-inquiry" name="inquiryType" required>
            <option disabled value="">Choose an inquiry type</option>
            <option value="General inquiry">General inquiry</option>
            <option value="Project inquiry">Project inquiry</option>
            <option value="Partnership">Partnership</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClassName} htmlFor="contact-message">Message<RequiredMark /></label>
          <textarea className={fieldClassName + " min-h-32 resize-y"} id="contact-message" maxLength={2500} minLength={10} name="message" placeholder="How can we help?" required rows={5} />
        </div>
      </div>

      <button
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-[var(--radius-control)] bg-brand-orange px-5 py-3 font-bold text-brand-dark transition-[filter] hover:brightness-95 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        disabled={status === "pending"}
        type="submit"
      >
        {status === "pending" ? "Preparing emailâ€¦" : "Continue to email"}
      </button>

      {message ? (
        <p className="type-ui mt-3 text-brand-dark/70" aria-live={status === "error" ? "assertive" : "polite"} role={status === "error" ? "alert" : "status"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}



