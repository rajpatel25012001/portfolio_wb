"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS_DATA, STATS_DATA } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        {/* Stats Row */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "1.5rem", marginBottom: "5rem" }}>
          {STATS_DATA.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="glass-card" style={{ padding: "2rem 1.5rem", textAlign: "center" }}>
              <div className="text-gradient" style={{ fontFamily: "var(--font-display)", fontSize: "2.25rem", fontWeight: 700, lineHeight: 1.1 }}>{stat.value}</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <SectionHeading badge="💬 Feedback" title="What People Say" subtitle="Testimonials from mentors, clients, and collaborators." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "1.5rem", maxWidth: 800, margin: "0 auto" }}>
          {TESTIMONIALS_DATA.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.6 }} className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2rem", color: "var(--accent-secondary)", opacity: 0.4, marginBottom: "1rem", fontFamily: "var(--font-display)" }}>&ldquo;</div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, fontStyle: "italic", marginBottom: "1.5rem" }}>{t.quote}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.9rem" }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text-primary)" }}>{t.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
