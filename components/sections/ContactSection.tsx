"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "subject" | "message";
type FormData = Record<FieldName, string>;
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = { type: "idle" | "success" | "error"; message: string };

const EMPTY_FORM: FormData = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

const socialLinks = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
    icon: <FaWhatsapp className="h-5 w-5" aria-hidden="true" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/Amanhost",
    icon: <FaGithub className="h-5 w-5" aria-hidden="true" />,
  },
];

const inputClasses =
  "w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-neutral-500 focus:outline-hidden focus:border-emerald-500/50 transition-colors";

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as FieldName]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    const firstInvalid = Object.keys(fieldErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setStatus({ type: "idle", message: "" });
      return;
    }

    const { serviceId, templateId, publicKey } = emailjsConfig;
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: "Email service is not configured. Please reach out via WhatsApp instead.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "idle", message: "" });
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setStatus({ type: "success", message: "Message sent successfully!" });
      setFormData(EMPTY_FORM);
    } catch {
      setStatus({ type: "error", message: "Failed to send message. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = `Hello, my name is ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
  const fwWhatsAppLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const fieldProps = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: formData[name],
    onChange: handleInputChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-red-400">
        {errors[name]}
      </p>
    ) : null;

  return (
    <SectionWrapper id="contact_connect" labelledBy="contact_connect-heading">
      <SectionHeader
        id="contact_connect-heading"
        accent="Get in Touch"
        title="Let's Connect"
        subtitle="Have a project in mind? Let's discuss how we can work together"
      />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left side */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-neutral-400 leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be
              part of your vision. Let&apos;s build something amazing together.
            </p>
          </div>

          <GlassCard>
            <address className="space-y-4 not-italic">
              <div className="flex items-center gap-3 text-neutral-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm">{siteConfig.email}</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-sm">Jaunpur, India</span>
              </div>
            </address>
          </GlassCard>

          <div>
            <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-4">
              Social Links
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Aman Prakash on ${link.name}`}
                  className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06] text-neutral-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right side — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard>
            <h3 id="contact-form-heading" className="text-xl font-semibold text-white mb-6 font-montserrat">
              Send a Message
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              aria-labelledby="contact-form-heading"
              noValidate
            >
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  autoComplete="name"
                  className={inputClasses}
                  required
                  {...fieldProps("name")}
                />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  autoComplete="email"
                  className={inputClasses}
                  required
                  {...fieldProps("email")}
                />
                {fieldError("email")}
              </div>
              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input type="text" placeholder="Subject" className={inputClasses} {...fieldProps("subject")} />
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your message
                </label>
                <textarea
                  rows={4}
                  placeholder="Your message..."
                  className={cn(inputClasses, "resize-none")}
                  required
                  {...fieldProps("message")}
                />
                {fieldError("message")}
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className={cn(
                  "w-full px-6 py-3 rounded-xl text-white font-semibold transition-all duration-300",
                  loading
                    ? "bg-neutral-600 cursor-not-allowed"
                    : "bg-linear-to-r from-emerald-500 to-teal-500 hover:shadow-lg hover:shadow-emerald-500/25",
                )}
                whileHover={!loading ? { scale: 1.01 } : {}}
                whileTap={!loading ? { scale: 0.99 } : {}}
              >
                {loading ? "Sending..." : "Send Email"}
              </motion.button>

              <a
                href={fwWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex justify-center px-6 py-3 rounded-xl bg-green-600/80 text-white font-semibold hover:bg-green-600 transition-all border border-green-500/20"
              >
                Send via WhatsApp
              </a>

              <div
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className="empty:-mt-4"
              >
                {status.message && (
                  <motion.p
                    className={cn(
                      "text-sm text-center",
                      status.type === "error" ? "text-red-300" : "text-neutral-300",
                    )}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {status.message}
                  </motion.p>
                )}
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
