"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS_DATA } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filteredProjects =
    filter === "featured"
      ? PROJECTS_DATA.filter((p) => p.featured)
      : PROJECTS_DATA;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          badge="🚀 Portfolio"
          title="Featured Projects"
          subtitle="Real-world applications built with modern technologies and AI-driven development workflows."
        />

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
            marginBottom: "3rem",
          }}
        >
          {(["all", "featured"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "0.5rem 1.25rem",
                borderRadius: "100px",
                border:
                  filter === f
                    ? "1px solid var(--accent-primary)"
                    : "1px solid var(--border-subtle)",
                background:
                  filter === f
                    ? "rgba(99, 102, 241, 0.15)"
                    : "transparent",
                color:
                  filter === f
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                fontSize: "0.85rem",
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                transition: "all 0.3s var(--ease-smooth)",
                textTransform: "capitalize",
              }}
            >
              {f === "all" ? "All Projects" : "Featured"}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 380px), 1fr))",
            gap: "1.5rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlowCard
                  glowColor={
                    project.color === "#6366f1"
                      ? "99, 102, 241"
                      : project.color === "#8b5cf6"
                      ? "139, 92, 246"
                      : project.color === "#22d3ee"
                      ? "34, 211, 238"
                      : project.color === "#34d399"
                      ? "52, 211, 153"
                      : project.color === "#f472b6"
                      ? "244, 114, 182"
                      : "251, 146, 60"
                  }
                >
                  <div style={{ padding: "1.75rem" }}>
                    {/* Header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "1rem",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            marginBottom: "0.375rem",
                          }}
                        >
                          {project.featured && (
                            <span
                              style={{
                                fontSize: "0.65rem",
                                fontWeight: 600,
                                padding: "0.15rem 0.5rem",
                                borderRadius: "100px",
                                background: `${project.color}20`,
                                color: project.color,
                                border: `1px solid ${project.color}30`,
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                              }}
                            >
                              Featured
                            </span>
                          )}
                        </div>
                        <h3
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.25rem",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                          }}
                        >
                          {project.title}
                        </h3>
                        <p
                          style={{
                            fontSize: "0.85rem",
                            color: project.color,
                            fontWeight: 500,
                            marginTop: "0.125rem",
                          }}
                        >
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Decorative icon */}
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "10px",
                          background: `${project.color}12`,
                          border: `1px solid ${project.color}25`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.1rem",
                          flexShrink: 0,
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={project.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.9rem",
                        lineHeight: "1.7",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Expandable Details */}
                    <button
                      onClick={() =>
                        setExpandedProject(
                          expandedProject === project.title
                            ? null
                            : project.title
                        )
                      }
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--accent-primary)",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        cursor: "pointer",
                        padding: 0,
                        marginBottom: "1rem",
                        fontFamily: "var(--font-body)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.375rem",
                      }}
                    >
                      {expandedProject === project.title
                        ? "Show less"
                        : "Show details"}
                      <motion.span
                        animate={{
                          rotate:
                            expandedProject === project.title ? 180 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        style={{ display: "inline-flex" }}
                      >
                        ↓
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {expandedProject === project.title && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <div
                            style={{
                              padding: "1rem",
                              background: "rgba(0, 0, 0, 0.2)",
                              borderRadius: "10px",
                              marginBottom: "1rem",
                            }}
                          >
                            <div style={{ marginBottom: "0.75rem" }}>
                              <span
                                style={{
                                  fontSize: "0.7rem",
                                  fontWeight: 600,
                                  color: "var(--text-muted)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.08em",
                                }}
                              >
                                Problem Solved
                              </span>
                              <p
                                style={{
                                  color: "var(--text-secondary)",
                                  fontSize: "0.85rem",
                                  marginTop: "0.25rem",
                                }}
                              >
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <span
                                style={{
                                  fontSize: "0.7rem",
                                  fontWeight: 600,
                                  color: "var(--text-muted)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.08em",
                                }}
                              >
                                AI Usage
                              </span>
                              <p
                                style={{
                                  color: "var(--text-secondary)",
                                  fontSize: "0.85rem",
                                  marginTop: "0.25rem",
                                }}
                              >
                                {project.aiUsage}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Tech Tags */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.375rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            padding: "0.25rem 0.625rem",
                            borderRadius: "6px",
                            background: "var(--bg-secondary)",
                            border: "1px solid var(--border-subtle)",
                            fontSize: "0.75rem",
                            color: "var(--text-muted)",
                            fontWeight: 500,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div style={{ display: "flex", gap: "0.75rem" }}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.375rem",
                          fontSize: "0.8rem",
                          color: "var(--text-secondary)",
                          textDecoration: "none",
                          transition: "color 0.3s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color =
                            "var(--text-primary)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color =
                            "var(--text-secondary)")
                        }
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                        Code
                      </a>
                      {project.live && project.live !== "#" && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.375rem",
                            fontSize: "0.8rem",
                            color: "var(--text-secondary)",
                            textDecoration: "none",
                            transition: "color 0.3s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color =
                              "var(--text-primary)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color =
                              "var(--text-secondary)")
                          }
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
