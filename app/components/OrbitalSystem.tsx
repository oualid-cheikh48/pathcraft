"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import MainCard from "./MainCard";

// ── Node data ──────────────────────────────────────────────────────────────
const NODES = [
  {
    id: "formation",
    icon: "🎓",
    color: "#60a5fa",
    shadowColor: "rgba(96,165,250,0.35)",
    offset: { x: -360 * 1.35, y: -180 * 1.35 },
    content: {
      title: "Parcours Académique",
      items: [
        { title: "Master Cybersécurité & Dev", org: "ETNA, Paris", period: "2026 – 2028", tag: "En cours" },
        { title: "Master IA & Big Data", org: "IPSSI, Lyon", period: "2024 – 2025", tag: "Diplômé" },
        { title: "Ingénieur SI & Dev Logiciel", org: "SUPMTI, Maroc", period: "2019 – 2024", tag: "Diplômé" },
      ],
    },
  },
  {
    id: "experience",
    icon: "⚡",
    color: "#a78bfa",
    shadowColor: "rgba(167,139,250,0.35)",
    offset: { x: 360 * 1.35, y: -150 * 1.35 },
    content: {
      title: "Expériences Pro",
      items: [
        { title: "Ingénieur Full Stack", org: "MYTOWER", period: "Fév – Août 2024", tag: "Java / API REST" },
        { title: "Dev Full Stack PHP", org: "KPI Telecom", period: "Août 2022 – Mai 2023", tag: "Laravel / CRM" },
        { title: "Dev Backend PHP", org: "FCPO", period: "Janv – Fév 2022", tag: "API REST / ERP" },
      ],
    },
  },
  {
    id: "skills",
    icon: "🧠",
    color: "#34d399",
    shadowColor: "rgba(52,211,153,0.35)",
    offset: { x: -350 * 1.35, y: 90 * 1.35 },
    content: {
      title: "Stack Technique",
      stacks: [
        { label: "PHP / Laravel", level: 90 },
        { label: "Java / Spring Boot", level: 80 },
        { label: "Vue.js / React", level: 75 },
        { label: "SQL / PostgreSQL", level: 85 },
        { label: "Docker / K8s", level: 70 },
        { label: "Python / ML", level: 65 },
      ],
    },
  },
  {
    id: "projects",
    icon: "🚀",
    color: "#f472b6",
    shadowColor: "rgba(244,114,182,0.35)",
    offset: { x: 350 * 1.35, y: 90 * 1.35 },
    content: {
      title: "Projets Clés",
      items: [
        { title: "LipSync AI", org: "React · TensorFlow · MediaPipe", period: "Lecture labiale temps réel", tag: "IA" },
        { title: "Pipeline ETL", org: "Python · SQL · MongoDB", period: "Data Lake automatisé", tag: "Data" },
        { title: "Infra Conteneurisée", org: "Docker · K8s · GitLab CI", period: "CI/CD pipeline complet", tag: "DevOps" },
      ],
    },
  },
  {
    id: "cyber",
    icon: "🔐",
    color: "#fb923c",
    shadowColor: "rgba(251,146,60,0.35)",
    offset: { x: 0 , y: 160 * 1.35},
    content: {
      title: "Cybersécurité",
      stacks: [
        { label: "Wireshark / Nmap", level: 70 },
        { label: "Tests intrusion (Metasploit)", level: 55 },
        { label: "Linux / Bash scripting", level: 80 },
        { label: "OWASP / MITRE ATT&CK", level: 65 },
        { label: "SIEM / EDR (notions)", level: 50 },
      ],
    },
  },
];

// ── SVG Connector ──────────────────────────────────────────────────────────
function Connector({
  from, to, color, visible,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  visible: boolean;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const d = `M ${from.x} ${from.y} C ${from.x + dx * 0.4} ${from.y}, ${from.x + dx * 0.6} ${to.y}, ${to.x} ${to.y}`;

  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth="1"
      fill="none"
      strokeDasharray="6 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: visible ? 1 : 0, opacity: visible ? 0.55 : 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    />
  );
}

// ── Node Card ──────────────────────────────────────────────────────────────
function NodeCard({
  node, visible, left, top,
}: {
  node: (typeof NODES)[0];
  visible: boolean;
  left: number;
  top: number;
}) {
  return (
    <motion.div
      className="node-card"
      style={{
        position: "fixed",
        width: 240,
        left,
        top,
        zIndex: 30,
        pointerEvents: visible ? "auto" : "none",
        boxShadow: visible ? `0 0 40px ${node.shadowColor}` : "none",
        borderColor: visible ? `${node.color}50` : "rgba(255,255,255,0.08)",
      }}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.72,
        y: visible ? 0 : 14,
      }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: "1rem" }}>{node.icon}</span>
        <span style={{
          fontWeight: 700, fontSize: "0.75rem",
          letterSpacing: "0.1em", textTransform: "uppercase" as const,
          color: node.color,
        }}>
          {node.content.title}
        </span>
      </div>

      {/* Items list */}
      {"items" in node.content && node.content.items && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {node.content.items.map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "#f1f5f9", lineHeight: 1.3 }}>
                {item.title}
              </div>
              <div style={{ fontSize: "0.6rem", fontFamily: "'Space Mono', monospace", color: "#64748b", marginTop: 2 }}>
                {item.org} · {item.period}
              </div>
              <span className="pill" style={{
                marginTop: 5, display: "inline-block",
                background: `${node.color}18`, borderColor: `${node.color}45`, color: node.color,
              }}>
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Skill bars */}
      {"stacks" in node.content && node.content.stacks && (
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {node.content.stacks.map((s, i) => (
            <div key={i}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                fontSize: "0.62rem", fontFamily: "'Space Mono', monospace",
                color: "#64748b", marginBottom: 4,
              }}>
                <span>{s.label}</span>
                <span style={{ color: node.color }}>{s.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-bar-fill"
                  style={{ background: `linear-gradient(90deg, ${node.color}, ${node.color}88)` }}
                  initial={{ width: 0 }}
                  animate={{ width: visible ? `${s.level}%` : 0 }}
                  transition={{ delay: i * 0.07, duration: 0.65, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function OrbitalSystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleNodes, setVisibleNodes] = useState<Set<number>>(new Set());

  // ✅ FIX: window only accessed inside useEffect (no SSR crash)
  const [vp, setVp] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const update = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const cx = vp.w / 2;
  const cy = vp.h / 2;
  const TOTAL = NODES.length + 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const next = new Set<number>();
      NODES.forEach((_, i) => {
        if (v >= (i + 1) / TOTAL) next.add(i);
      });
      setVisibleNodes(next);
    });
  }, [scrollYProgress]);

  const ready = vp.w > 0;

  return (
    <div ref={containerRef} style={{ height: `${TOTAL * 100}vh`, position: "relative" }}>

      {/* Sticky viewport */}
      <div style={{
        position: "sticky", top: 0, height: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",transform: "translateY(-100px)",
      }}>
        {/* Central card */}
        <div style={{ position: "relative", zIndex: 20 }}>
          <MainCard />
        </div>

        {/* Scroll hint */}
        <motion.div
          style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", textAlign: "center", zIndex: 10 }}
          animate={{ opacity: [0.25, 0.7, 0.25] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <p style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
            color: "#64748b", letterSpacing: "0.12em", textTransform: "uppercase", margin: 0,
          }}>
            scroll pour découvrir
          </p>
          <div style={{ width: 1, height: 22, background: "linear-gradient(to bottom, #60a5fa, transparent)", margin: "8px auto 0" }} />
        </motion.div>
      </div>

      {/* ✅ SVG connectors — fixed to viewport, z:15, rendered after viewport is known */}
      {ready && (
        <svg style={{
          position: "fixed", inset: 0,
          width: "100vw", height: "100vh",
          pointerEvents: "none", zIndex: 15, overflow: "visible",
        }}
          viewBox={`0 0 ${vp.w} ${vp.h}`}
        >
          {NODES.map((node, i) => (
            <Connector
              key={node.id}
              from={{ x: cx, y: cy }}
              to={{ x: cx + node.offset.x, y: cy + node.offset.y }}
              color={node.color}
              visible={visibleNodes.has(i)}
            />
          ))}
        </svg>
      )}

      {/* ✅ Node cards — fixed to viewport, z:30 (above SVG + above main card) */}
      {ready && NODES.map((node, i) => (
        <NodeCard
          key={node.id}
          node={node}
          visible={visibleNodes.has(i)}
          left={cx + node.offset.x * 1.1 - 120}
          top={cy + node.offset.y * 1.1 - 80}
        />
      ))}
    </div>
  );
}