"use client";

import { motion } from "framer-motion";
import { AI_WORK_DATA } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";

export default function AIWork() {
  return (
    <section id="ai-work" className="section">
      <div className="container">
        <SectionHeading
          badge="🤖 AI-First"
          title="AI-Driven Development"
          subtitle={AI_WORK_DATA.subtitle}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: "1.5rem",
            marginBottom: "4rem",
          }}
        >
          {AI_WORK_DATA.workflows.map((workflow, i) => (
            <motion.div
              key={workflow.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlowCard glowColor="139, 92, 246">
                <div style={{ padding: "1.75rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "1.25rem" }}>
                    {workflow.icon}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.75rem" }}>{workflow.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.7", marginBottom: "1.25rem" }}>{workflow.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                    {workflow.tools.map((tool) => (
                      <span key={tool} style={{ padding: "0.2rem 0.6rem", borderRadius: 6, background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)", fontSize: "0.72rem", color: "var(--text-accent)", fontWeight: 500 }}>{tool}</span>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        {/* Philosophy Quote */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} style={{ textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
          <div style={{ position: "relative", padding: "2.5rem", borderRadius: 20, background: "linear-gradient(135deg, rgba(139,92,246,0.05), rgba(99,102,241,0.05))", border: "1px solid rgba(139,92,246,0.15)" }}>
            <span style={{ position: "absolute", top: "-0.25rem", left: "2rem", fontSize: "4rem", fontFamily: "var(--font-display)", color: "var(--accent-secondary)", opacity: 0.3, lineHeight: 1 }}>&ldquo;</span>
            <p style={{ fontSize: "1.2rem", fontStyle: "italic", color: "var(--text-primary)", lineHeight: "1.7" }}>{AI_WORK_DATA.philosophy}</p>
            <div style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-accent)", fontWeight: 600 }}>— Raj Patel</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
