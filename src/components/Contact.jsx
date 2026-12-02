import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Download,
  Send,
  Check,
  Copy,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _subject: `Portfolio Inquiry: ${form.subject.trim()}`,
            message: form.message.trim(),
            _template: "table",
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === "false" || data.success === false) {
        throw new Error(
          data.message ||
            "Unable to deliver message right now. Please try WhatsApp or email directly."
        );
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err?.message ||
          "Network error while sending message. Please use the direct email or WhatsApp option."
      );
    }
  };

  const mailtoFallback = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F2F1EC]/60 border-b border-[#E4E3DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column — Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] leading-[1.15] mb-5">
              Have an Idea?{" "}
              <span className="font-serif italic font-normal text-[#0F4C3A]">
                Let&apos;s Build Something Great Together.
              </span>
            </h2>
            <p className="text-base text-[#5C5B57] leading-relaxed mb-8">
              Available for full-stack development, IT project management, technical team leadership, and freelance product builds.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white border border-[#E4E3DD]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-lg bg-[#0F4C3A]/10 text-[#0F4C3A] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5B57]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-medium text-[#141413] hover:text-[#0F4C3A] truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg border border-[#E4E3DD] text-[#5C5B57] hover:text-[#141413] hover:border-[#141413] transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#0F4C3A]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={`tel:${PERSONAL_INFO.phoneRaw}`}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#E4E3DD] hover:border-[#141413]/40 transition-colors"
              >
                <div className="p-2.5 rounded-lg bg-[#0F4C3A]/10 text-[#0F4C3A] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5B57]">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-[#141413]">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#E4E3DD]">
                <div className="p-2.5 rounded-lg bg-[#0F4C3A]/10 text-[#0F4C3A] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5B57]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#141413]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0F4C3A] text-white text-xs font-medium hover:bg-[#0B3A2C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Me
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Swayam_Rishabh_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#141413] border border-[#E4E3DD] text-xs font-medium hover:border-[#141413] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Column — Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white border border-[#E4E3DD] rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-[#141413] mb-1">
              Send a Direct Inquiry
            </h3>
            <p className="text-sm text-[#5C5B57] mb-6">
              Fill out the form below to send an email directly to {PERSONAL_INFO.email}.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#141413] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border text-sm text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A] transition-colors ${
                      errors.name ? "border-red-500" : "border-[#E4E3DD]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#141413] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border text-sm text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A] transition-colors ${
                      errors.email ? "border-red-500" : "border-[#E4E3DD]"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, role opportunity, or consultation"
                  className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border text-sm text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A] transition-colors ${
                    errors.subject ? "border-red-500" : "border-[#E4E3DD]"
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about your project, timeline, or role..."
                  className={`w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border text-sm text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A] transition-colors resize-y ${
                    errors.message ? "border-red-500" : "border-[#E4E3DD]"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status === "success" && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#0F4C3A]/10 border border-[#0F4C3A]/25 text-sm text-[#0F4C3A] flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    Thank you! Your message has been submitted to {PERSONAL_INFO.email}. I will get back to you soon.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <a
                    href={mailtoFallback}
                    className="inline-block text-xs font-semibold underline hover:text-red-900"
                  >
                    Open in your default email app instead &rarr;
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141413] text-white text-sm font-medium hover:bg-[#0F4C3A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
