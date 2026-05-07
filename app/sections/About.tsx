"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="h-screen flex justify-center items-center">

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="card p-8 max-w-lg text-center"
      >
        <h2 className="text-2xl mb-4 glow">About Me</h2>

        <p className="text-gray-400">
          Ingénieur spécialisé en intelligence artificielle, data et cybersécurité.
          Je développe des solutions innovantes avec une approche moderne et performante.
        </p>
      </motion.div>

    </section>
  );
}