"use client";

import { motion } from "framer-motion";
import { HERO_CONTENT } from "@/lib/constants";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.5 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        zIndex: 1,
      }}
    >
      {/* Animated gradient rings */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          pointerEvents: "none",
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 0.5 + i * 0.3, ease: "easeOut" }}
            style={{
              position: "absolute",
              inset: `${i * 80}px`,
              borderRadius: "50%",
              border: `1px solid rgba(99, 102, 241, ${0.1 - i * 0.03})`,
            }}
            className="animate-spin-slow"
          />
        ))}
      </div>

      {/* Floating particles */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.5, 0],
              y: [0, -100 - Math.random() * 200],
              x: [0, (Math.random() - 0.5) * 100],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeOut",
            }}
            style={{
              position: "absolute",
              width: 2 + Math.random() * 3 + "px",
              height: 2 + Math.random() * 3 + "px",
              borderRadius: "50%",
              background: i % 3 === 0 ? "var(--accent-primary)" : i % 3 === 1 ? "var(--accent-cyan)" : "var(--accent-tertiary)",
              left: Math.random() * 100 + "%",
              top: 60 + Math.random() * 40 + "%",
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="badge" style={{ marginBottom: "1.5rem" }}>
              <span className="glow-dot" style={{ width: "6px", height: "6px" }} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.1rem",
              marginBottom: "0.75rem",
              fontWeight: 400,
              letterSpacing: "0.02em",
            }}
          >
            {HERO_CONTENT.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="heading-xl"
            style={{ marginBottom: "1rem" }}
          >
            <span className="text-gradient">{HERO_CONTENT.name}</span>
          </motion.h1>

          {/* Animated Roles */}
          <motion.div
            variants={itemVariants}
            style={{
              marginBottom: "1.5rem",
              fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              minHeight: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AnimatedText words={HERO_CONTENT.roles} interval={2500} />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              lineHeight: "1.8",
              maxWidth: "650px",
              margin: "0 auto 2.5rem",
            }}
          >
            {HERO_CONTENT.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "4rem",
            }}
          >
            <MagneticButton
              href={HERO_CONTENT.cta.primary.href}
              className="btn-primary"
            >
              <span>{HERO_CONTENT.cta.primary.label}</span>
              <span>→</span>
            </MagneticButton>
            <MagneticButton
              href={HERO_CONTENT.cta.secondary.href}
              className="btn-outline"
            >
              {HERO_CONTENT.cta.secondary.label}
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {HERO_CONTENT.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + i * 0.1, duration: 0.5 }}
                style={{ textAlign: "center" }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                  }}
                  className="text-gradient"
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    marginTop: "0.25rem",
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "0.7rem",
            color: "var(--text-muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "20px",
            height: "32px",
            borderRadius: "12px",
            border: "1.5px solid var(--text-muted)",
            display: "flex",
            justifyContent: "center",
            paddingTop: "6px",
          }}
        >
          <motion.div
            animate={{ opacity: [1, 0], y: [0, 10] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: "3px",
              height: "6px",
              borderRadius: "3px",
              background: "var(--text-muted)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
