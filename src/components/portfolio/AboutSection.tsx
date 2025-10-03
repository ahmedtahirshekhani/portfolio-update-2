"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <h2 className="text-2xl font-bold mb-6">About</h2>
      <div className="max-w-none">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Hi! I&apos;m <strong>Ahmed Tahir Shekhani</strong> — a passionate <strong>Full Stack Developer</strong> who loves building 
          <strong> high-performance</strong> web applications with great user experiences.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          With <strong>5+ years</strong> of experience, I work with <strong>React</strong>, <strong>Next.js</strong>, 
          <strong> Python</strong>, and <strong>AI/ML</strong> technologies to solve complex problems and create solutions that users love.
        </p>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          I&apos;m always learning <strong>new technologies</strong>, contributing to <strong>open-source</strong> projects, 
          and helping other developers grow their skills.
        </p>
      </div>
    </motion.section>
  );
} 