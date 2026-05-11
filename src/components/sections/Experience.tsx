"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_DATA } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading badge="💼 Career" title="Experience" subtitle="Professional roles and internships that shaped my development journey." />

        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          {/* Timeline line */}
          <div style={{ position: "absolute", left: 19, top: 10, bottom: 10, width: 1, background: "linear-gradient(180deg, var(--accent-primary), var(--accent-secondary), transparent)" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {EXPERIENCE_DATA.map((exp, i) => (
              <motion.div key={exp.title} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }} style={{ display: "flex", gap: "1.5rem" }}>
                {/* Timeline dot */}
                <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", background: "var(--bg-surface)", border: "2px solid var(--accent-primary)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 15px rgba(99,102,241,0.3)", zIndex: 1 }}>
                  <span style={{ fontSize: "1rem" }}>{exp.type === "internship" ? "🏢" : "💻"}</span>
                </div>

                {/* Content card */}
                <div className="glass-card" style={{ padding: "1.5rem", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)" }}>{exp.title}</h3>
                      <p style={{ fontSize: "0.9rem", color: "var(--accent-primary)", fontWeight: 500 }}>{exp.company}</p>
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", padding: "0.25rem 0.75rem", borderRadius: 100, background: "var(--bg-secondary)", border: "1px solid var(--border-subtle)" }}>{exp.period}</span>
                  </div>

                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1rem" }}>{exp.description}</p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                    {exp.highlights.map((h) => (
                      <div key={h} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        <span style={{ color: "var(--accent-emerald)", fontSize: "0.7rem" }}>▹</span>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
