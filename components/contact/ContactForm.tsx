"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { TbAlertTriangle, TbLoader2, TbSend } from "react-icons/tb";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "subject" | "message";
type FormData = Record<FieldName, string>;
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY_FORM: FormData = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EASE = [0.16, 1, 0.3, 1] as const;

// Public EmailJS identifiers, injected at build time from `.env.local` (never committed).
const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (data.message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

const fieldClass = (invalid: boolean) =>
  cn(
    "peer w-full rounded-xl border bg-white/[0.03] px-4 pb-2.5 pt-6 text-white placeholder-transparent transition-[border-color,background-color,box-shadow] duration-300",
    "focus:bg-white/[0.05] focus:outline-hidden focus:ring-4",
    invalid
      ? "border-red-400/60 focus:border-red-400 focus:ring-red-400/10"
      : "border-white/[0.08] hover:border-white/15 focus:border-emerald-400/60 focus:ring-emerald-400/10",
  );

const labelClass =
  "pointer-events-none absolute left-4 top-2 text-[0.7rem] font-medium uppercase tracking-wider text-fg-subtle transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[0.7rem] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-emerald-300";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [sentName, setSentName] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as FieldName]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    const firstInvalid = Object.keys(fieldErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const { serviceId, templateId, publicKey } = emailjsConfig;
    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage("Email service is not configured. Please reach out via WhatsApp instead.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setSentName(formData.name.trim().split(/\s+/)[0] ?? "");
      setFormData(EMPTY_FORM);
      setStatus("success");
    } catch {
      setErrorMessage("Failed to send message. Please try again.");
      setStatus("error");
    }
  };

  const whatsappMessage = `Hello, my name is ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const field = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const fieldError = (name: FieldName) => (
    <AnimatePresence initial={false}>
      {errors[name] && (
        <motion.p
          id={`contact-${name}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <TbAlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          {errors[name]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  const sending = status === "sending";

  return (
    <div className="relative overflow-hidden rounded-3xl surface p-6 sm:p-9">
      <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-[80px]" aria-hidden="true" />

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            className="relative flex min-h-[30rem] flex-col items-center justify-center text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            role="status"
            aria-live="polite"
          >
            <div className="relative">
              {[0, 1].map((ring) => (
                <span
                  key={ring}
                  className="absolute inset-0 rounded-full border border-emerald-400/50 animate-pulse-ring"
                  style={{ animationDelay: `${ring * 1.2}s` }}
                  aria-hidden="true"
                />
              ))}
              <svg viewBox="0 0 80 80" className="relative h-20 w-20" aria-hidden="true">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="rgba(16,185,129,0.1)"
                  stroke="#34d399"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.path
                  d="M25 41 l10 10 l20 -22"
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
                />
              </svg>
            </div>
            <h3 className="mt-8 font-display text-2xl font-semibold text-white">Message sent successfully!</h3>
            <p className="mt-3 max-w-sm text-fg-muted">
              Thanks{sentName ? `, ${sentName}` : ""}. Your message is in my inbox and I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 rounded-xl border border-emerald-400/40 px-5 py-2.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-400/10"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="relative space-y-5"
            aria-labelledby="contact-form-heading"
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div>
              <h2 id="contact-form-heading" className="font-display text-2xl font-semibold text-white">
                Send a message
              </h2>
              <p className="mt-1 text-sm text-fg-subtle">Fields marked * are required.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="relative">
                  <input type="text" placeholder="Full name" autoComplete="name" required className={fieldClass(Boolean(errors.name))} {...field("name")} />
                  <label htmlFor="contact-name" className={labelClass}>
                    Full name *
                  </label>
                </div>
                {fieldError("name")}
              </div>
              <div>
                <div className="relative">
                  <input type="email" placeholder="Email address" autoComplete="email" required className={fieldClass(Boolean(errors.email))} {...field("email")} />
                  <label htmlFor="contact-email" className={labelClass}>
                    Email address *
                  </label>
                </div>
                {fieldError("email")}
              </div>
            </div>

            <div className="relative">
              <input type="text" placeholder="Subject" className={fieldClass(false)} {...field("subject")} />
              <label htmlFor="contact-subject" className={labelClass}>
                Subject
              </label>
            </div>

            <div>
              <div className="relative">
                <textarea rows={6} placeholder="Your message" required className={cn(fieldClass(Boolean(errors.message)), "resize-none")} {...field("message")} />
                <label htmlFor="contact-message" className={labelClass}>
                  Your message *
                </label>
              </div>
              <div className="flex items-start justify-between gap-4">
                {fieldError("message")}
                <span className="ml-auto mt-1.5 font-mono text-[0.68rem] text-fg-subtle" aria-hidden="true">
                  {formData.message.trim().length} chars
                </span>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {status === "error" && (
                <motion.p
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <TbAlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {errorMessage}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                whileHover={sending ? undefined : { y: -2 }}
                whileTap={sending ? undefined : { scale: 0.98 }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition-[box-shadow,background-color] duration-300",
                  sending
                    ? "cursor-wait bg-white/10 text-fg-muted"
                    : "bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 text-ink-950 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(34,211,238,0.7)]",
                )}
              >
                {sending ? (
                  <>
                    <TbLoader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <TbSend className="h-4 w-4" aria-hidden="true" />
                    Send email
                  </>
                )}
              </motion.button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/25 px-6 py-3.5 font-semibold text-emerald-200 transition-colors hover:border-emerald-400/60 hover:bg-emerald-400/10"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
