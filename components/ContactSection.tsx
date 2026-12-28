"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Send,
  AlertCircle,
  CheckCircle2,
  Globe,
  Loader2,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PERSONAL_INFO, SITE_CONFIG } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmitStatus {
  type: "success" | "info" | "error";
  text: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim() || subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const openMailtoFallback = () => {
    const mailtoSubject = encodeURIComponent(subject.trim());
    const mailtoBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setStatus(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        fallback?: string;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          text:
            data.message ??
            "Your message has been sent! A confirmation email has been sent to your inbox.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (data.fallback === "mailto") {
        openMailtoFallback();
        setStatus({
          type: "info",
          text:
            "SMTP is not configured on this server yet, so your default email client was opened with your message. You can also email me directly at " +
            PERSONAL_INFO.email +
            ".",
        });
        return;
      }

      setStatus({
        type: "error",
        text:
          data.error ??
          "Unable to send message right now. Please try emailing me directly.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. Please try emailing me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to Full Stack, Flutter, and Software Engineer opportunities. Feel free to reach out directly."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Details Card */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Direct Contact
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-3 flex items-start gap-3 text-slate-800 hover:text-blue-600 transition-colors group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-600 group-hover:border-blue-200">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500">Email</span>
                    <span className="block text-sm sm:text-base font-medium break-all">
                      {PERSONAL_INFO.email}
                    </span>
                  </span>
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-slate-500">Phone</span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                    className="block text-sm sm:text-base font-medium text-slate-800 hover:text-blue-600 transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-slate-500">Location</span>
                  <span className="block text-sm sm:text-base font-medium text-slate-800">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Profiles &amp; Resume
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors"
                  >
                    <LinkedInIcon className="h-4 w-4 text-blue-600" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.ucbyte}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors"
                  >
                    <Globe className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    <span>UCByte</span>
                  </a>
                  <a
                    href={SITE_CONFIG.resumePath}
                    download={SITE_CONFIG.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form (SMTP with mailto fallback) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-lg font-semibold text-slate-900">
                  Send a Message
                </h3>
                <span className="text-xs text-slate-500">
                  Instant email delivery &amp; confirmation reply
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Opportunity / Software Engineer Role"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
                {errors.subject ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role or project..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 resize-y"
                />
                {errors.message ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              {status ? (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                      : status.type === "error"
                      ? "border-red-200 bg-red-50/70 text-red-900"
                      : "border-blue-200 bg-blue-50/70 text-blue-900"
                  }`}
                >
                  {status.type === "error" ? (
                    <AlertCircle
                      className="h-4 w-4 text-red-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        status.type === "success"
                          ? "text-emerald-600"
                          : "text-blue-600"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{status.text}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 underline underline-offset-4"
                >
                  Or email directly
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
