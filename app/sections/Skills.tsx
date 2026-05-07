"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Java", level: 80 },
  { name: "SQL", level: 85 },
  { name: "Cybersecurity", level: 75 },
  { name: "Docker", level: 70 },
  { name: "Linux", level: 75 },
];

export default function Skills() {
  return (
    <section className="h-screen flex flex-col justify-center items-center">
      <h2 className="text-4xl mb-10">Skills</h2>

      <div className="w-2/3">
        {skills.map((skill, i) => (
          <div key={i} className="mb-6">
            <p>{skill.name}</p>
            <div className="w-full bg-gray-800 h-2 rounded">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                className="h-2 bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}