"use client";

import { motion } from "framer-motion";
import { SKILLS_DATA } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          badge="⚡ Tech Stack"
          title="Skills & Expertise"
          subtitle="Technologies I use to build premium digital experiences, from frontend interfaces to AI-powered systems."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {SKILLS_DATA.categories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: catIndex * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlowCard
                glowColor={
                  category.color === "#6366f1"
                    ? "99, 102, 241"
                    : category.color === "#8b5cf6"
                    ? "139, 92, 246"
                    : category.color === "#22d3ee"
                    ? "34, 211, 238"
                    : "52, 211, 153"
                }
              >
                <div style={{ padding: "1.75rem" }}>
                  {/* Category Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    <span
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: `${category.color}15`,
                        border: `1px solid ${category.color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.25rem",
                      }}
                    >
                      {category.icon}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.125rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}
                    >
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIndex * 0.1 + skillIndex * 0.05,
                          duration: 0.4,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "0.375rem",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.85rem",
                              color: "var(--text-secondary)",
                              fontWeight: 500,
                            }}
                          >
                            {skill.name}
                          </span>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--text-muted)",
                              fontFamily: "var(--font-mono)",
                            }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: "4px",
                            borderRadius: "4px",
                            background: "var(--bg-secondary)",
                            overflow: "hidden",
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: catIndex * 0.1 + skillIndex * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              height: "100%",
                              borderRadius: "4px",
                              background: `linear-gradient(90deg, ${category.color}, ${category.color}88)`,
                              boxShadow: `0 0 10px ${category.color}40`,
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
