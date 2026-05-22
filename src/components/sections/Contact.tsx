"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const SITE_CONFIG = {
  email: "rajpatel.work25@gmail.com",
  phone: "+91 8799350736",
  location: "Vadodara, Gujarat, India",
};

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/rajpatel25012001", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/raj-patel-826b70290/", icon: "linkedin" },
  { label: "Email", href: "mailto:rajpatel.work25@gmail.com", icon: "email" },
];

// ─── EmailJS config ───────────────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create a service (Gmail) → copy Service ID below
// 3. Create a template → copy Template ID below
//    Template variables to use: {{from_name}}, {{from_email}}, {{message}}
// 4. Copy your Public Key from Account → API Keys
const EMAILJS_SERVICE_ID  = "service_3b2ijpm";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_zr2b8ul";  // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY  = "3_lLbR_pZZa-SEOaE";   // e.g. "abcDEFghiJKL"
// ─────────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  formState.name,
          from_email: formState.email,
          message:    formState.message,
          to_email:   SITE_CONFIG.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const buttonLabel =
    status === "sending" ? "Sending…"
    : status === "sent"  ? "✓ Message Sent!"
    : status === "error" ? "✗ Failed — try again"
    : "Send Message →";

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          badge="📬 Get In Touch"
          title="Let's Build Together"
          subtitle="Have a project in mind, want to collaborate, or just say hello? I'd love to hear from you."
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "3rem", maxWidth: 900, margin: "0 auto" }}>

          {/* ── Left — Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "1rem" }}>
              Ready to create something <span className="text-gradient">extraordinary</span>?
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              I&apos;m always open to new opportunities, interesting projects, and creative collaborations.
              Whether you&apos;re a startup, agency, or fellow developer — let&apos;s connect.
            </p>

            {/* Contact Details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { icon: "📧", label: "Email",    value: SITE_CONFIG.email,    href: `mailto:${SITE_CONFIG.email}` },
                { icon: "📱", label: "Phone",    value: SITE_CONFIG.phone,    href: `tel:${SITE_CONFIG.phone.replace(/\s/g,"")}` },
                { icon: "📍", label: "Location", value: SITE_CONFIG.location, href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
                    {icon}
                  </span>
                  <div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
                    {href
                      ? <a href={href} style={{ color: "var(--text-primary)", textDecoration: "none", fontSize: "0.95rem" }}>{value}</a>
                      : <span style={{ color: "var(--text-primary)", fontSize: "0.95rem" }}>{value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Social — GitHub + LinkedIn + Email only */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.icon !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-card"
                  title={link.label}
                  style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10, fontSize: "0.85rem", fontWeight: 700, color: "var(--text-secondary)", textDecoration: "none", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent-primary)"; e.currentTarget.style.color = "var(--text-primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.color = "var(--text-secondary)"; }}
                >
                  {link.icon === "github" ? "GH" : link.icon === "linkedin" ? "LI" : "✉"}
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Right — Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Your Name</label>
                  <input type="text" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} placeholder="John Doe" className="form-input" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Email Address</label>
                  <input type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} placeholder="john@example.com" className="form-input" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Message</label>
                  <textarea required value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} placeholder="Tell me about your project..." className="form-input" rows={5} />
                </div>

                <MagneticButton
                  className="btn-primary"
                  strength={0.15}
                  disabled={status === "sending"}
                  style={{ opacity: status === "sending" ? 0.7 : 1 }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", width: "100%", justifyContent: "center" }}>
                    {buttonLabel}
                  </span>
                </MagneticButton>

                {status === "error" && (
                  <p style={{ fontSize: "0.8rem", color: "#f87171", textAlign: "center", marginTop: "-0.5rem" }}>
                    Something went wrong. Please email me directly at {SITE_CONFIG.email}
                  </p>
                )}
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}