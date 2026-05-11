"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  gradient?: boolean;
  children?: ReactNode;
  align?: "left" | "center";
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  gradient = true,
  children,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: align, marginBottom: "4rem" }}
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1.25rem",
          }}
        >
          <span className="badge">{badge}</span>
        </motion.div>
      )}

      <h2 className={`heading-lg ${gradient ? "text-gradient" : ""}`}>
        {title}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            color: "var(--text-secondary)",
            maxWidth: "600px",
            margin: align === "center" ? "1rem auto 0" : "1rem 0 0",
            fontSize: "1.05rem",
            lineHeight: "1.7",
          }}
        >
          {subtitle}
        </motion.p>
      )}

      {children}
    </motion.div>
  );
}
