"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function MainCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const maxTilt = 10;
      card.style.transform = `perspective(1000px) rotateY(${dx * maxTilt}deg) rotateX(${-dy * maxTilt}deg) scale(1.02)`;
    };

    const handleLeave = () => {
      card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)`;
    };

    window.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const skills = ["PHP", "Laravel", "Java", "Vue.js", "Docker", "SQL", "Python", "IA/ML"];

  return (
    <motion.div
      ref={cardRef}
      className="main-card"
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{ transition: "transform 0.12s ease-out", zIndex: 20 }}
    >
      {/* Pulse ring behind */}
      <div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(96,165,250,0.12), transparent 60%)",
          animation: "pulseRing 4s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      {/* Top status */}
      <div className="flex justify-center mb-5">
        <span className="pill-green pill flex items-center gap-1.5">
          <span
            style={{
              display: "inline-block",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent-3)",
              animation: "pulseRing 1.5s ease-in-out infinite",
            }}
          />
          DISPONIBLE IMMÉDIATEMENT
        </span>
      </div>

      {/* Photo */}
      <div className="flex justify-center mb-5">
        <div className="photo-ring" style={{ width: 90, height: 90 }}>
          <img
            src="/pdp.jpg"
            alt="Oualid Cheikh"
            style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
              background: "linear-gradient(135deg, #1e3a5f, #2d1b69)",
            }}
            onError={(e) => {
              // fallback initials avatar
              const el = e.currentTarget as HTMLImageElement;
              el.style.display = "none";
              const parent = el.parentElement!;
              const fallback = document.createElement("div");
              fallback.style.cssText = `
                width:90px;height:90px;border-radius:50%;
                background:linear-gradient(135deg,#1e3a5f,#2d1b69);
                display:flex;align-items:center;justify-content:center;
                font-family:'Syne',sans-serif;font-size:24px;font-weight:800;
                color:rgba(96,165,250,0.9);letter-spacing:2px;
              `;
              fallback.textContent = "OC";
              parent.appendChild(fallback);
            }}
          />
        </div>
      </div>

      {/* Name */}
      <h1
        className="glow-text"
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.6rem",
          letterSpacing: "-0.02em",
          margin: 0,
          background: "linear-gradient(135deg, #fff 30%, rgba(96,165,250,0.9))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Oualid Cheikh
      </h1>

      {/* Title */}
      <p
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.65rem",
          color: "var(--accent)",
          letterSpacing: "0.15em",
          margin: "6px 0 0",
          textTransform: "uppercase",
        }}
      >
        Full Stack · IA · DevSecOps
      </p>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, var(--border-glow), transparent)",
          margin: "18px 0",
          opacity: 0.5,
        }}
      />

      {/* Contact */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "0.72rem",
          fontFamily: "'Space Mono', monospace",
          color: "var(--muted)",
        }}
      >
        <span>📍 France (mobilité nationale)</span>
        <span>📧 cheikh.oualiidd@gmail.com</span>
        <span>📱 +33 7 77 96 31 16</span>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, var(--border-glow), transparent)",
          margin: "18px 0",
          opacity: 0.3,
        }}
      />

      {/* Skills pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "center" }}>
        {skills.map((s, i) => (
          <motion.span
            key={s}
            className="pill"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.07, duration: 0.3 }}
          >
            {s}
          </motion.span>
        ))}
      </div>

      {/* Rythme */}
      <p
        style={{
          marginTop: 16,
          fontSize: "0.62rem",
          fontFamily: "'Space Mono', monospace",
          color: "rgba(100,116,139,0.7)",
          lineHeight: 1.6,
        }}
      >
        Alternance · Présence continue
        <br />
        1 vendredi de formation/mois
      </p>
    </motion.div>
  );
}