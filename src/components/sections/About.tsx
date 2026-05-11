"use client";

import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          badge="✦ About Me"
          title="Building the Future"
          subtitle="A Computer Science Engineering student obsessed with crafting premium digital experiences powered by AI."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "3rem",
            marginBottom: "5rem",
          }}
        >
          {/* Left — Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {ABOUT_CONTENT.description.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "1rem",
                    lineHeight: "1.8",
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Terminal-style info card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="terminal-window"
              style={{ marginTop: "2rem" }}
            >
              <div className="terminal-header">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
                <span style={{ marginLeft: "8px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  raj@dev ~ about.sh
                </span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="terminal-prompt">$</span>
                  <span className="terminal-command">whoami</span>
                </div>
                <div className="terminal-output">Raj Patel — CS Engineer, AI-First Developer</div>
                <br />
                <div className="terminal-line">
                  <span className="terminal-prompt">$</span>
                  <span className="terminal-command">cat skills.json | jq &apos;.focus&apos;</span>
                </div>
                <div className="terminal-output">[&quot;MERN Stack&quot;, &quot;Frontend Engineering&quot;, &quot;AI Workflows&quot;]</div>
                <br />
                <div className="terminal-line">
                  <span className="terminal-prompt">$</span>
                  <span className="terminal-command">echo $PASSION</span>
                </div>
                <div className="terminal-output">Building products that matter ✨</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3
              className="heading-sm"
              style={{
                color: "var(--text-accent)",
                marginBottom: "2rem",
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              My Journey
            </h3>

            <div style={{ position: "relative" }}>
              {/* Timeline line */}
              <div
                style={{
                  position: "absolute",
                  left: "15px",
                  top: "10px",
                  bottom: "10px",
                  width: "1px",
                  background: "linear-gradient(180deg, var(--accent-primary), var(--accent-tertiary), transparent)",
                }}
              />

              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                {ABOUT_CONTENT.journey.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    style={{
                      display: "flex",
                      gap: "1.5rem",
                      alignItems: "flex-start",
                    }}
                  >
                    {/* Dot */}
                    <div
                      style={{
                        flexShrink: 0,
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        background: "var(--bg-surface)",
                        border: "2px solid var(--accent-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 15px rgba(99, 102, 241, 0.3)",
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "var(--accent-primary)",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.8rem",
                          color: "var(--accent-primary)",
                          fontWeight: 600,
                        }}
                      >
                        {item.year}
                      </span>
                      <h4
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.1rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginTop: "0.25rem",
                        }}
                      >
                        {item.title}
                      </h4>
                      <p
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "0.9rem",
                          lineHeight: "1.6",
                          marginTop: "0.375rem",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
