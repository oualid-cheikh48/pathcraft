"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex justify-center items-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="card p-10 text-center w-[350px] border-glow"
      >
        <h1 className="text-3xl font-bold glow">
          Oualid CHEIKH
        </h1>

        <p className="mt-4 text-gray-400">
          IA • Data • Cybersecurity
        </p>

        <div className="mt-6 flex justify-center gap-4 text-sm text-gray-500">
          <span>⚡ Dev</span>
          <span>🧠 AI</span>
          <span>🔐 Sec</span>
        </div>
      </motion.div>

    </section>
  );
}